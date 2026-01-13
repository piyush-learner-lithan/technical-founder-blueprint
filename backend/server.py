from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timezone
from curriculum_data import CURRICULUM_DATA


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Technical Founder Blueprint API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class UserProgress(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str = "default"  # In production, use actual user IDs
    phase_id: str
    chapter_id: str
    section_id: Optional[str] = None
    completed: bool = False
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class Bookmark(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str = "default"
    phase_id: str
    chapter_id: str
    section_id: str
    title: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class SearchQuery(BaseModel):
    query: str

# Curriculum Routes
@api_router.get("/curriculum")
async def get_curriculum():
    """Get the complete curriculum data"""
    return CURRICULUM_DATA

@api_router.get("/curriculum/phases")
async def get_phases():
    """Get all phases overview"""
    phases = []
    for phase in CURRICULUM_DATA["phases"]:
        phases.append({
            "id": phase["id"],
            "phase_number": phase["phase_number"],
            "title": phase["title"],
            "description": phase["description"],
            "duration": phase["duration"],
            "icon": phase["icon"],
            "chapters_count": len(phase["chapters"])
        })
    return {"phases": phases}

@api_router.get("/curriculum/phase/{phase_id}")
async def get_phase(phase_id: str):
    """Get detailed information about a specific phase"""
    for phase in CURRICULUM_DATA["phases"]:
        if phase["id"] == phase_id:
            return phase
    raise HTTPException(status_code=404, detail="Phase not found")

@api_router.get("/curriculum/phase/{phase_id}/chapter/{chapter_id}")
async def get_chapter(phase_id: str, chapter_id: str):
    """Get detailed information about a specific chapter"""
    for phase in CURRICULUM_DATA["phases"]:
        if phase["id"] == phase_id:
            for chapter in phase["chapters"]:
                if chapter["id"] == chapter_id:
                    return chapter
    raise HTTPException(status_code=404, detail="Chapter not found")

# Progress Tracking
@api_router.post("/progress")
async def save_progress(progress: UserProgress):
    """Save user progress"""
    doc = progress.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    # Update or insert
    await db.progress.update_one(
        {
            "user_id": progress.user_id,
            "phase_id": progress.phase_id,
            "chapter_id": progress.chapter_id,
            "section_id": progress.section_id
        },
        {"$set": doc},
        upsert=True
    )
    return {"status": "success", "progress": progress}

@api_router.get("/progress")
async def get_progress(user_id: str = "default"):
    """Get user progress"""
    progress_list = await db.progress.find(
        {"user_id": user_id},
        {"_id": 0}
    ).to_list(1000)
    
    for p in progress_list:
        if isinstance(p.get('timestamp'), str):
            p['timestamp'] = datetime.fromisoformat(p['timestamp'])
    
    return {"progress": progress_list}

@api_router.get("/progress/stats")
async def get_progress_stats(user_id: str = "default"):
    """Get progress statistics"""
    progress_list = await db.progress.find(
        {"user_id": user_id, "completed": True},
        {"_id": 0}
    ).to_list(1000)
    
    total_phases = len(CURRICULUM_DATA["phases"])
    total_chapters = sum(len(phase["chapters"]) for phase in CURRICULUM_DATA["phases"])
    
    completed_phases = len(set(p["phase_id"] for p in progress_list))
    completed_chapters = len(set(f"{p['phase_id']}-{p['chapter_id']}" for p in progress_list))
    
    return {
        "total_phases": total_phases,
        "completed_phases": completed_phases,
        "total_chapters": total_chapters,
        "completed_chapters": completed_chapters,
        "completion_percentage": round((completed_chapters / total_chapters) * 100, 1) if total_chapters > 0 else 0
    }

# Bookmarks
@api_router.post("/bookmarks")
async def add_bookmark(bookmark: Bookmark):
    """Add a bookmark"""
    doc = bookmark.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    await db.bookmarks.insert_one(doc)
    return {"status": "success", "bookmark": bookmark}

@api_router.get("/bookmarks")
async def get_bookmarks(user_id: str = "default"):
    """Get user bookmarks"""
    bookmarks = await db.bookmarks.find(
        {"user_id": user_id},
        {"_id": 0}
    ).to_list(1000)
    
    for b in bookmarks:
        if isinstance(b.get('timestamp'), str):
            b['timestamp'] = datetime.fromisoformat(b['timestamp'])
    
    return {"bookmarks": bookmarks}

@api_router.delete("/bookmarks/{bookmark_id}")
async def delete_bookmark(bookmark_id: str):
    """Delete a bookmark"""
    result = await db.bookmarks.delete_one({"id": bookmark_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Bookmark not found")
    return {"status": "success"}

# Search
@api_router.post("/search")
async def search_curriculum(search_query: SearchQuery):
    """Search through curriculum content"""
    query = search_query.query.lower()
    results = []
    
    for phase in CURRICULUM_DATA["phases"]:
        # Search in phase
        if query in phase["title"].lower() or query in phase["description"].lower():
            results.append({
                "type": "phase",
                "phase_id": phase["id"],
                "title": phase["title"],
                "description": phase["description"],
                "match": "title or description"
            })
        
        # Search in chapters
        for chapter in phase["chapters"]:
            if query in chapter["title"].lower():
                results.append({
                    "type": "chapter",
                    "phase_id": phase["id"],
                    "chapter_id": chapter["id"],
                    "title": chapter["title"],
                    "phase_title": phase["title"],
                    "match": "chapter title"
                })
            
            # Search in sections
            for section in chapter.get("sections", []):
                if query in section["title"].lower() or query in section["content"].lower():
                    results.append({
                        "type": "section",
                        "phase_id": phase["id"],
                        "chapter_id": chapter["id"],
                        "section_title": section["title"],
                        "chapter_title": chapter["title"],
                        "phase_title": phase["title"],
                        "match": "section content"
                    })
    
    return {"query": query, "results": results[:50], "total": len(results)}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()