import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Typography,
    Box,
    Chip,
    LinearProgress,
    IconButton,
    Breadcrumbs,
    Link,
} from '@mui/material';
import {
    ArrowBack,
    PlayCircleOutline,
    CheckCircle,
    Timer,
    Lock,
    Science,
    Code,
    Business,
} from '@mui/icons-material';
import AGCard from '../components/AGCard';
import AGButton from '../components/AGButton';
import { CURRICULUM_DATA, ENGINEERING_MARVELS } from '../data/mockData';
import { motion } from 'framer-motion';

const getTypeIcon = (type) => {
    switch (type) {
        case 'theory': return <Science sx={{ fontSize: 16 }} />;
        case 'project': return <Code sx={{ fontSize: 16 }} />;
        case 'business': return <Business sx={{ fontSize: 16 }} />;
        default: return <Science sx={{ fontSize: 16 }} />;
    }
};

const PhaseDetail = () => {
    const { phaseId } = useParams();
    const navigate = useNavigate();

    const phase = CURRICULUM_DATA.phases.find(p => p.id === phaseId);

    if (!phase) {
        return (
            <Box sx={{ p: 4, textAlign: 'center' }}>
                <Typography variant="h5">Phase not found</Typography>
                <AGButton onClick={() => navigate('/')} sx={{ mt: 2 }}>Back to Dashboard</AGButton>
            </Box>
        );
    }

    const totalHours = phase.chapters.reduce((acc, ch) => acc + (parseInt(ch.duration) || 0), 0);
    const marvelCount = phase.chapters.filter(ch => ch.marvel).length;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Breadcrumb */}
            <Box sx={{ mb: 3 }}>
                <Breadcrumbs>
                    <Link
                        underline="hover"
                        color="inherit"
                        onClick={() => navigate('/')}
                        sx={{ cursor: 'pointer', fontSize: '0.875rem' }}
                    >
                        Dashboard
                    </Link>
                    <Typography color="text.primary" sx={{ fontSize: '0.875rem', fontWeight: 500 }}>
                        Phase {phase.number}
                    </Typography>
                </Breadcrumbs>
            </Box>

            {/* Header */}
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 3, mb: 4 }}>
                <IconButton
                    onClick={() => navigate('/')}
                    sx={{ bgcolor: 'background.paper', boxShadow: 1, '&:hover': { bgcolor: 'primary.light' } }}
                >
                    <ArrowBack />
                </IconButton>
                <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                        <Chip
                            label={`Phase ${phase.number}`}
                            size="small"
                            sx={{ bgcolor: phase.color + '20', color: phase.color, fontWeight: 700 }}
                        />
                        <Chip
                            label={phase.duration}
                            size="small"
                            icon={<Timer sx={{ fontSize: 14 }} />}
                            variant="outlined"
                        />
                        {marvelCount > 0 && (
                            <Chip
                                label={`${marvelCount} Case Studies`}
                                size="small"
                                variant="outlined"
                                sx={{ borderColor: '#7C4DFF', color: '#7C4DFF' }}
                            />
                        )}
                    </Box>
                    <Typography variant="h3" sx={{ fontWeight: 800, mb: 0.5 }}>
                        {phase.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        {phase.description}
                    </Typography>
                </Box>
            </Box>

            {/* Phase Info Cards */}
            <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap' }}>
                <AGCard sx={{ p: 2, flex: 1, minWidth: 200, bgcolor: phase.color + '08' }}>
                    <Typography variant="caption" color="text.secondary">Project</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{phase.project}</Typography>
                </AGCard>
                <AGCard sx={{ p: 2, flex: 1, minWidth: 200, bgcolor: phase.color + '08' }}>
                    <Typography variant="caption" color="text.secondary">Outcome</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{phase.outcome}</Typography>
                </AGCard>
            </Box>

            {/* Progress */}
            <AGCard sx={{ p: 3, mb: 4, bgcolor: phase.color + '08' }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2" fontWeight={600}>Your Progress</Typography>
                    <Typography variant="body2" color="text.secondary">0 / {phase.chapters.length} chapters</Typography>
                </Box>
                <LinearProgress
                    variant="determinate"
                    value={0}
                    sx={{ '& .MuiLinearProgress-bar': { bgcolor: phase.color } }}
                />
            </AGCard>

            {/* Chapters */}
            <Typography variant="h5" sx={{ mb: 3, fontWeight: 700 }}>
                Chapters
            </Typography>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {phase.chapters.map((chapter, index) => {
                    const marvel = chapter.marvel ? ENGINEERING_MARVELS.find(m => m.id === chapter.marvel) : null;

                    return (
                        <AGCard
                            key={chapter.id}
                            sx={{
                                p: 0,
                                display: 'flex',
                                alignItems: 'stretch',
                                overflow: 'hidden',
                                cursor: 'pointer',
                            }}
                            onClick={() => navigate(`/chapter/${chapter.id}`)}
                        >
                            {/* Index */}
                            <Box
                                sx={{
                                    width: 70,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    bgcolor: index === 0 ? phase.color + '15' : 'rgba(0,0,0,0.02)',
                                    borderRight: '1px solid',
                                    borderColor: 'divider',
                                }}
                            >
                                {index === 0 ? (
                                    <PlayCircleOutline sx={{ color: phase.color, fontSize: 28 }} />
                                ) : (
                                    <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 600 }}>
                                        {String(index + 1).padStart(2, '0')}
                                    </Typography>
                                )}
                            </Box>

                            {/* Content */}
                            <Box sx={{ flex: 1, p: 2.5 }}>
                                <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                                    <Box sx={{ flex: 1 }}>
                                        <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                                            {chapter.number} {chapter.title}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                                            {chapter.description}
                                        </Typography>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                <Timer sx={{ fontSize: 14, color: 'text.secondary' }} />
                                                <Typography variant="caption" color="text.secondary">
                                                    {chapter.duration}
                                                </Typography>
                                            </Box>
                                            <Chip
                                                icon={getTypeIcon(chapter.type)}
                                                label={chapter.type}
                                                size="small"
                                                variant="outlined"
                                                sx={{ height: 24 }}
                                            />
                                            {marvel && (
                                                <Chip
                                                    label={`📚 ${marvel.company}`}
                                                    size="small"
                                                    sx={{
                                                        height: 24,
                                                        bgcolor: '#7C4DFF15',
                                                        color: '#7C4DFF',
                                                        fontWeight: 600,
                                                    }}
                                                />
                                            )}
                                        </Box>
                                    </Box>
                                    <Box sx={{ ml: 2, display: 'flex', alignItems: 'center' }}>
                                        {index === 0 ? (
                                            <AGButton variant="contained" size="small">
                                                Start
                                            </AGButton>
                                        ) : (
                                            <Lock sx={{ color: 'text.disabled', fontSize: 20 }} />
                                        )}
                                    </Box>
                                </Box>
                            </Box>
                        </AGCard>
                    );
                })}
            </Box>
        </motion.div>
    );
};

export default PhaseDetail;
