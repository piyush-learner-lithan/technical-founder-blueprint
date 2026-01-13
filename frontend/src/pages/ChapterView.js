import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Typography,
    Box,
    Chip,
    Breadcrumbs,
    Link,
    Divider,
    Grid,
    IconButton,
    LinearProgress,
} from '@mui/material';
import {
    ArrowBack,
    ArrowForward,
    Timer,
    Code,
    Science,
    Build,
    CheckCircle,
    Lightbulb,
    TrendingUp,
    MenuBook,
    PlayCircle,
} from '@mui/icons-material';
import AGCard from '../components/AGCard';
import AGButton from '../components/AGButton';
import { CURRICULUM_DATA, ENGINEERING_MARVELS, CHAPTER_CONTENT } from '../data/mockData';
import { motion } from 'framer-motion';

const ChapterView = () => {
    const { chapterId } = useParams();
    const navigate = useNavigate();

    // Find the chapter and its phase
    let chapter = null;
    let phase = null;
    let chapterIndex = -1;
    let allChapters = [];

    // Build flat list of all chapters for navigation
    CURRICULUM_DATA.phases.forEach(p => {
        p.chapters.forEach((ch, idx) => {
            allChapters.push({ chapter: ch, phase: p, index: allChapters.length });
            if (ch.id === chapterId) {
                chapter = ch;
                phase = p;
                chapterIndex = allChapters.length - 1;
            }
        });
    });

    if (!chapter || !phase) {
        return (
            <Box sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h5">Chapter not found</Typography>
                <AGButton onClick={() => navigate('/')} sx={{ mt: 2 }}>Back to Dashboard</AGButton>
            </Box>
        );
    }

    const content = CHAPTER_CONTENT[chapterId] || {};
    const marvel = chapter.marvel ? ENGINEERING_MARVELS.find(m => m.id === chapter.marvel) : null;
    const prevChapter = chapterIndex > 0 ? allChapters[chapterIndex - 1] : null;
    const nextChapter = chapterIndex < allChapters.length - 1 ? allChapters[chapterIndex + 1] : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Breadcrumb */}
            <Box sx={{ mb: 3 }}>
                <Breadcrumbs>
                    <Link underline="hover" color="inherit" onClick={() => navigate('/')} sx={{ cursor: 'pointer', fontSize: '0.875rem' }}>
                        Dashboard
                    </Link>
                    <Link underline="hover" color="inherit" onClick={() => navigate(`/phase/${phase.id}`)} sx={{ cursor: 'pointer', fontSize: '0.875rem' }}>
                        Phase {phase.number}
                    </Link>
                    <Typography color="text.primary" sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                        {chapter.number}
                    </Typography>
                </Breadcrumbs>
            </Box>

            {/* Header */}
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3, mb: 4 }}>
                <IconButton
                    onClick={() => navigate(`/phase/${phase.id}`)}
                    sx={{ bgcolor: 'background.paper', boxShadow: 1 }}
                >
                    <ArrowBack />
                </IconButton>
                <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1, flexWrap: 'wrap' }}>
                        <Chip
                            label={`Chapter ${chapter.number}`}
                            size="small"
                            sx={{ bgcolor: phase.color + '20', color: phase.color, fontWeight: 700 }}
                        />
                        <Chip
                            label={chapter.duration}
                            size="small"
                            icon={<Timer sx={{ fontSize: 14 }} />}
                            variant="outlined"
                        />
                        <Chip
                            label={chapter.type}
                            size="small"
                            icon={chapter.type === 'theory' ? <Science sx={{ fontSize: 14 }} /> : <Code sx={{ fontSize: 14 }} />}
                            variant="outlined"
                        />
                    </Box>
                    <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
                        {chapter.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        {chapter.description}
                    </Typography>
                </Box>
            </Box>

            {/* Progress Bar */}
            <AGCard sx={{ p: 2, mb: 4, bgcolor: phase.color + '08' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="body2" fontWeight={600}>Chapter Progress</Typography>
                    <Typography variant="caption" color="text.secondary">0% Complete</Typography>
                </Box>
                <LinearProgress
                    variant="determinate"
                    value={0}
                    sx={{ '& .MuiLinearProgress-bar': { bgcolor: phase.color } }}
                />
            </AGCard>

            {/* Main Content Grid */}
            <Grid container spacing={4}>
                {/* Left Column - Main Content */}
                <Grid item xs={12} lg={8}>
                    {/* Theory Section */}
                    {content.theory && (
                        <AGCard sx={{ p: 4, mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <MenuBook sx={{ color: phase.color }} />
                                <Typography variant="h5" sx={{ fontWeight: 700 }}>Theory</Typography>
                            </Box>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                {content.theory.title}
                            </Typography>
                            {content.theory.sections.map((section, i) => (
                                <Box key={i} sx={{ mb: 3 }}>
                                    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1, color: phase.color }}>
                                        {section.heading}
                                    </Typography>
                                    <Typography variant="body1" sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
                                        {section.content}
                                    </Typography>
                                </Box>
                            ))}
                        </AGCard>
                    )}

                    {/* Engineering Marvel Section */}
                    {marvel && marvel.fullContent && (
                        <AGCard sx={{ p: 4, mb: 3, bgcolor: '#1A1A2E', color: 'white' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <Science sx={{ color: '#7C4DFF' }} />
                                <Typography variant="h5" sx={{ fontWeight: 700 }}>Engineering Marvel</Typography>
                                <Chip label={marvel.company} size="small" sx={{ bgcolor: '#7C4DFF', color: 'white', ml: 'auto' }} />
                            </Box>

                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                                {marvel.title}
                            </Typography>

                            {/* Challenge */}
                            <Box sx={{ mb: 3 }}>
                                <Typography variant="overline" sx={{ color: '#F59E0B', fontWeight: 700 }}>
                                    THE CHALLENGE
                                </Typography>
                                <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mt: 1 }}>
                                    {marvel.fullContent.challenge}
                                </Typography>
                            </Box>

                            <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

                            {/* Innovations */}
                            <Typography variant="overline" sx={{ color: '#7C4DFF', fontWeight: 700 }}>
                                KEY INNOVATIONS
                            </Typography>
                            <Grid container spacing={2} sx={{ mt: 1, mb: 3 }}>
                                {marvel.fullContent.innovations.map((innovation, i) => (
                                    <Grid item xs={12} sm={6} key={i}>
                                        <Box sx={{ p: 2, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.05)' }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                                <Lightbulb sx={{ color: '#7C4DFF', fontSize: 18 }} />
                                                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                                    {innovation.title}
                                                </Typography>
                                            </Box>
                                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                                                {innovation.description}
                                            </Typography>
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>

                            {/* Takeaways */}
                            <Typography variant="overline" sx={{ color: '#10B981', fontWeight: 700 }}>
                                YOUR TAKEAWAYS
                            </Typography>
                            <Box sx={{ mt: 1 }}>
                                {marvel.fullContent.takeaways.map((takeaway, i) => (
                                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                                        <CheckCircle sx={{ color: '#10B981', fontSize: 16 }} />
                                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                                            {takeaway}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </AGCard>
                    )}

                    {/* Project Section */}
                    {chapter.project && (
                        <AGCard sx={{ p: 4, mb: 3, background: `linear-gradient(135deg, ${phase.color}15 0%, ${phase.color}05 100%)` }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                                <Code sx={{ color: phase.color }} />
                                <Typography variant="h5" sx={{ fontWeight: 700 }}>Build Project</Typography>
                            </Box>

                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
                                {chapter.project}
                            </Typography>

                            {content.project && (
                                <>
                                    <Typography variant="body1" sx={{ mb: 3, color: 'text.secondary' }}>
                                        {content.project.description}
                                    </Typography>

                                    {content.project.features && (
                                        <Box sx={{ mb: 3 }}>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1 }}>
                                                Features to Implement:
                                            </Typography>
                                            {content.project.features.map((feature, i) => (
                                                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: phase.color }} />
                                                    <Typography variant="body2" color="text.secondary">{feature}</Typography>
                                                </Box>
                                            ))}
                                        </Box>
                                    )}

                                    {content.project.successCriteria && (
                                        <Box sx={{ p: 2, bgcolor: 'rgba(16, 185, 129, 0.1)', borderRadius: 2, border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                                            <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1, color: '#10B981' }}>
                                                Success Criteria:
                                            </Typography>
                                            {content.project.successCriteria.map((criteria, i) => (
                                                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                                                    <CheckCircle sx={{ fontSize: 14, color: '#10B981' }} />
                                                    <Typography variant="body2">{criteria}</Typography>
                                                </Box>
                                            ))}
                                        </Box>
                                    )}
                                </>
                            )}

                            <AGButton
                                variant="contained"
                                startIcon={<PlayCircle />}
                                sx={{ mt: 3, bgcolor: phase.color, '&:hover': { bgcolor: phase.color } }}
                            >
                                Start Project
                            </AGButton>
                        </AGCard>
                    )}
                </Grid>

                {/* Right Column - Sidebar */}
                <Grid item xs={12} lg={4}>
                    {/* Topics Covered */}
                    {chapter.topics && chapter.topics.length > 0 && (
                        <AGCard sx={{ p: 3, mb: 3 }}>
                            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                                Topics Covered
                            </Typography>
                            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                                {chapter.topics.map((topic, i) => (
                                    <Chip
                                        key={i}
                                        label={topic}
                                        size="small"
                                        sx={{ bgcolor: 'rgba(0,0,0,0.05)' }}
                                    />
                                ))}
                            </Box>
                        </AGCard>
                    )}

                    {/* Tools */}
                    {chapter.tools && chapter.tools.length > 0 && (
                        <AGCard sx={{ p: 3, mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                                <Build sx={{ fontSize: 20, color: 'text.secondary' }} />
                                <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                                    Tools & Technologies
                                </Typography>
                            </Box>
                            {chapter.tools.map((tool, i) => (
                                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                    <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: phase.color }} />
                                    <Typography variant="body2">{tool}</Typography>
                                </Box>
                            ))}
                        </AGCard>
                    )}

                    {/* Engineering Marvel Link */}
                    {marvel && (
                        <AGCard
                            sx={{ p: 3, mb: 3, bgcolor: '#1A1A2E', color: 'white', cursor: 'pointer' }}
                            onClick={() => navigate('/marvels')}
                        >
                            <Typography variant="caption" sx={{ color: '#7C4DFF', fontWeight: 700 }}>
                                CASE STUDY
                            </Typography>
                            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                                {marvel.company}: {marvel.title}
                            </Typography>
                            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                                {marvel.valuation}
                            </Typography>
                        </AGCard>
                    )}

                    {/* Chapter Resources */}
                    <AGCard sx={{ p: 3 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2 }}>
                            Chapter Resources
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                            <AGButton variant="outlined" fullWidth size="small">
                                Download Starter Code
                            </AGButton>
                            <AGButton variant="outlined" fullWidth size="small">
                                View Solution
                            </AGButton>
                            <AGButton variant="outlined" fullWidth size="small">
                                Join Discussion
                            </AGButton>
                        </Box>
                    </AGCard>
                </Grid>
            </Grid>

            {/* Chapter Navigation */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 5, pt: 3, borderTop: '1px solid', borderColor: 'divider' }}>
                {prevChapter ? (
                    <AGButton
                        variant="outlined"
                        startIcon={<ArrowBack />}
                        onClick={() => navigate(`/chapter/${prevChapter.chapter.id}`)}
                    >
                        Previous: {prevChapter.chapter.title}
                    </AGButton>
                ) : (
                    <Box />
                )}
                {nextChapter && (
                    <AGButton
                        variant="contained"
                        endIcon={<ArrowForward />}
                        onClick={() => navigate(`/chapter/${nextChapter.chapter.id}`)}
                    >
                        Next: {nextChapter.chapter.title}
                    </AGButton>
                )}
            </Box>
        </motion.div>
    );
};

export default ChapterView;
