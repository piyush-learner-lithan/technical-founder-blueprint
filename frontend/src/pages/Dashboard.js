import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Typography,
    Box,
    Chip,
    LinearProgress,
    Grid,
} from '@mui/material';
import {
    Timer,
    ArrowForward,
    TrendingUp,
    EmojiEvents,
    LocalFireDepartment,
    AutoAwesome,
    School,
} from '@mui/icons-material';
import AGCard from '../components/AGCard';
import AGButton from '../components/AGButton';
import { CURRICULUM_DATA, ENGINEERING_MARVELS } from '../data/mockData';
import { motion } from 'framer-motion';

const StatCard = ({ icon, label, value, color }) => (
    <AGCard sx={{ p: 2.5, textAlign: 'center', bgcolor: color + '08' }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 1 }}>
            {icon}
        </Box>
        <Typography variant="h4" sx={{ fontWeight: 800, color: color }}>
            {value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
            {label}
        </Typography>
    </AGCard>
);

const PhaseCard = ({ phase, onClick }) => (
    <Grid item xs={12} sm={6} lg={4}>
        <AGCard
            onClick={onClick}
            sx={{
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            <Box sx={{ height: 4, bgcolor: phase.color, width: '100%' }} />
            <Box sx={{ p: 3, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                    <Chip
                        label={`Phase ${phase.number}`}
                        size="small"
                        sx={{
                            bgcolor: phase.color + '15',
                            color: phase.color,
                            fontWeight: 700,
                            fontSize: '0.7rem',
                        }}
                    />
                    <Typography variant="caption" color="text.secondary">
                        {phase.chapters.length} chapters
                    </Typography>
                </Box>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {phase.title}
                </Typography>
                <Typography
                    variant="caption"
                    sx={{ color: phase.color, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1, mb: 1.5 }}
                >
                    {phase.subtitle}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flex: 1 }}>
                    {phase.description}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                    <Timer sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="caption" color="text.secondary" fontWeight={500}>
                        {phase.duration}
                    </Typography>
                </Box>
                <AGButton
                    fullWidth
                    variant="outlined"
                    endIcon={<ArrowForward />}
                    sx={{
                        borderColor: phase.color,
                        color: phase.color,
                        '&:hover': { borderColor: phase.color, bgcolor: phase.color + '10' },
                    }}
                >
                    Explore Phase
                </AGButton>
            </Box>
        </AGCard>
    </Grid>
);

const MarvelPreview = ({ marvel }) => (
    <AGCard
        sx={{
            bgcolor: '#1A1A2E',
            color: 'white',
            p: 2,
            height: '100%',
        }}
    >
        <Typography variant="caption" sx={{ color: '#7C4DFF', fontWeight: 700 }}>
            {marvel.company}
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
            {marvel.title}
        </Typography>
        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
            {marvel.keyLessons.slice(0, 2).join(' • ')}
        </Typography>
    </AGCard>
);

const Dashboard = () => {
    const navigate = useNavigate();
    const totalChapters = CURRICULUM_DATA.phases.reduce((acc, p) => acc + p.chapters.length, 0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <Box sx={{ mb: 5 }}>
                <Typography variant="h1" sx={{ mb: 1 }}>
                    Welcome back, <span style={{ color: '#5E35B1' }}>Founder</span>.
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600 }}>
                    You're on your journey to becoming a Technical Founder. {CURRICULUM_DATA.duration} of comprehensive learning ahead.
                </Typography>
            </Box>

            {/* Stats */}
            <Grid container spacing={2} sx={{ mb: 5 }}>
                <Grid item xs={6} md={3}>
                    <StatCard
                        icon={<TrendingUp sx={{ fontSize: 28, color: '#5E35B1' }} />}
                        label="Progress"
                        value="0%"
                        color="#5E35B1"
                    />
                </Grid>
                <Grid item xs={6} md={3}>
                    <StatCard
                        icon={<LocalFireDepartment sx={{ fontSize: 28, color: '#F59E0B' }} />}
                        label="Day Streak"
                        value="0"
                        color="#F59E0B"
                    />
                </Grid>
                <Grid item xs={6} md={3}>
                    <StatCard
                        icon={<School sx={{ fontSize: 28, color: '#10B981' }} />}
                        label="Chapters"
                        value={`0/${totalChapters}`}
                        color="#10B981"
                    />
                </Grid>
                <Grid item xs={6} md={3}>
                    <StatCard
                        icon={<AutoAwesome sx={{ fontSize: 28, color: '#7C4DFF' }} />}
                        label="Case Studies"
                        value={ENGINEERING_MARVELS.length}
                        color="#7C4DFF"
                    />
                </Grid>
            </Grid>

            {/* Current Progress */}
            <AGCard sx={{ p: 3, mb: 5, background: 'linear-gradient(135deg, #5E35B1 0%, #7C4DFF 100%)' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Box>
                        <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                            Currently Learning
                        </Typography>
                        <Typography variant="h5" sx={{ color: 'white', fontWeight: 700 }}>
                            Phase 0: The Foundation
                        </Typography>
                    </Box>
                    <AGButton
                        variant="contained"
                        sx={{ bgcolor: 'white', color: '#5E35B1', '&:hover': { bgcolor: 'rgba(255,255,255,0.9)' } }}
                        onClick={() => navigate('/phase/phase-0')}
                    >
                        Continue Learning
                    </AGButton>
                </Box>
                <LinearProgress
                    variant="determinate"
                    value={5}
                    sx={{
                        height: 8,
                        borderRadius: 4,
                        bgcolor: 'rgba(255,255,255,0.2)',
                        '& .MuiLinearProgress-bar': { bgcolor: 'white' },
                    }}
                />
                <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.7)', mt: 1, display: 'block' }}>
                    0 of 3 chapters completed • ~19 hours remaining
                </Typography>
            </AGCard>

            {/* Engineering Marvels Preview */}
            <Box sx={{ mb: 5 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <Box>
                        <Typography variant="h4" sx={{ fontWeight: 700 }}>
                            Engineering Marvels
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Learn from billion-dollar companies
                        </Typography>
                    </Box>
                    <AGButton
                        variant="text"
                        endIcon={<ArrowForward />}
                        onClick={() => navigate('/marvels')}
                    >
                        View All
                    </AGButton>
                </Box>
                <Grid container spacing={2}>
                    {ENGINEERING_MARVELS.slice(0, 4).map((marvel) => (
                        <Grid item xs={12} sm={6} md={3} key={marvel.id}>
                            <MarvelPreview marvel={marvel} />
                        </Grid>
                    ))}
                </Grid>
            </Box>

            {/* Curriculum */}
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                Your Curriculum
            </Typography>
            <Grid container spacing={3}>
                {CURRICULUM_DATA.phases.map((phase) => (
                    <PhaseCard
                        key={phase.id}
                        phase={phase}
                        onClick={() => navigate(`/phase/${phase.id}`)}
                    />
                ))}
            </Grid>
        </motion.div>
    );
};

export default Dashboard;
