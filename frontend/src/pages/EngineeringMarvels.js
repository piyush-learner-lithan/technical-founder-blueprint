import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Typography,
    Box,
    Chip,
    Grid,
    Dialog,
    DialogContent,
    IconButton,
    Divider,
} from '@mui/material';
import { Close, TrendingUp, Lightbulb, CheckCircle } from '@mui/icons-material';
import AGCard from '../components/AGCard';
import AGButton from '../components/AGButton';
import { ENGINEERING_MARVELS } from '../data/mockData';
import { motion, AnimatePresence } from 'framer-motion';

const MarvelCard = ({ marvel, onClick }) => {
    return (
        <AGCard
            onClick={onClick}
            sx={{
                height: '100%',
                bgcolor: '#1A1A2E',
                color: 'white',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 20px 40px rgba(124, 77, 255, 0.3)',
                },
            }}
        >
            {/* Image */}
            <Box
                sx={{
                    height: 160,
                    background: `linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(26,26,46,0.95) 100%), url(${marvel.image})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    position: 'relative',
                }}
            >
                <Chip
                    label="CASE STUDY"
                    size="small"
                    sx={{
                        position: 'absolute',
                        top: 12,
                        left: 12,
                        bgcolor: 'rgba(124, 77, 255, 0.9)',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '0.65rem',
                    }}
                />
                <Chip
                    label={marvel.valuation}
                    size="small"
                    sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
                        bgcolor: 'rgba(16, 185, 129, 0.9)',
                        color: 'white',
                        fontWeight: 700,
                        fontSize: '0.65rem',
                    }}
                />
            </Box>

            {/* Content */}
            <Box sx={{ p: 2.5, flex: 1, display: 'flex', flexDirection: 'column' }}>
                <Typography
                    variant="caption"
                    sx={{
                        color: '#7C4DFF',
                        fontWeight: 700,
                        letterSpacing: 1,
                        mb: 0.5,
                    }}
                >
                    {marvel.company}
                </Typography>

                <Typography variant="h6" sx={{ fontWeight: 700, mb: 1, color: 'white' }}>
                    {marvel.title}
                </Typography>

                <Typography
                    variant="body2"
                    sx={{
                        color: 'rgba(255,255,255,0.7)',
                        mb: 2,
                        flex: 1,
                        lineHeight: 1.5,
                    }}
                >
                    {marvel.description}
                </Typography>

                {/* Key Lessons */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                    {marvel.keyLessons.map((lesson, i) => (
                        <Chip
                            key={i}
                            label={lesson}
                            size="small"
                            sx={{
                                bgcolor: 'rgba(255,255,255,0.1)',
                                color: 'rgba(255,255,255,0.8)',
                                fontSize: '0.7rem',
                                height: 24,
                            }}
                        />
                    ))}
                </Box>

                <AGButton
                    fullWidth
                    variant="outlined"
                    sx={{
                        borderColor: 'rgba(255,255,255,0.3)',
                        color: 'white',
                        '&:hover': {
                            borderColor: '#7C4DFF',
                            bgcolor: 'rgba(124, 77, 255, 0.1)',
                        },
                    }}
                >
                    Read Case Study
                </AGButton>
            </Box>
        </AGCard>
    );
};

const MarvelDetailModal = ({ marvel, open, onClose }) => {
    if (!marvel || !marvel.fullContent) return null;

    return (
        <Dialog
            open={open}
            onClose={onClose}
            maxWidth="md"
            fullWidth
            PaperProps={{
                sx: {
                    bgcolor: '#1A1A2E',
                    color: 'white',
                    borderRadius: 3,
                    maxHeight: '90vh',
                },
            }}
        >
            <DialogContent sx={{ p: 0 }}>
                {/* Header Image */}
                <Box
                    sx={{
                        height: 200,
                        background: `linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(26,26,46,0.95) 100%), url(${marvel.image})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        position: 'relative',
                    }}
                >
                    <IconButton
                        onClick={onClose}
                        sx={{
                            position: 'absolute',
                            top: 12,
                            right: 12,
                            bgcolor: 'rgba(0,0,0,0.5)',
                            color: 'white',
                            '&:hover': { bgcolor: 'rgba(0,0,0,0.7)' },
                        }}
                    >
                        <Close />
                    </IconButton>
                    <Box sx={{ position: 'absolute', bottom: 20, left: 24 }}>
                        <Chip
                            label={marvel.company}
                            sx={{ bgcolor: '#7C4DFF', color: 'white', fontWeight: 700, mb: 1 }}
                        />
                        <Typography variant="h4" sx={{ fontWeight: 800, color: 'white' }}>
                            {marvel.title}
                        </Typography>
                    </Box>
                </Box>

                {/* Content */}
                <Box sx={{ p: 4 }}>
                    {/* Challenge */}
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="overline" sx={{ color: '#F59E0B', fontWeight: 700 }}>
                            THE CHALLENGE
                        </Typography>
                        <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mt: 1 }}>
                            {marvel.fullContent.challenge}
                        </Typography>
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

                    {/* Innovations */}
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="overline" sx={{ color: '#7C4DFF', fontWeight: 700 }}>
                            KEY INNOVATIONS
                        </Typography>
                        <Grid container spacing={2} sx={{ mt: 1 }}>
                            {marvel.fullContent.innovations.map((innovation, i) => (
                                <Grid item xs={12} sm={6} key={i}>
                                    <Box
                                        sx={{
                                            p: 2,
                                            borderRadius: 2,
                                            bgcolor: 'rgba(255,255,255,0.05)',
                                            height: '100%',
                                        }}
                                    >
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                            <Lightbulb sx={{ color: '#7C4DFF', fontSize: 20 }} />
                                            <Typography variant="body1" sx={{ fontWeight: 600, color: 'white' }}>
                                                {innovation.title}
                                            </Typography>
                                        </Box>
                                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>
                                            {innovation.description}
                                        </Typography>
                                    </Box>
                                </Grid>
                            ))}
                        </Grid>
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

                    {/* Takeaways */}
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="overline" sx={{ color: '#10B981', fontWeight: 700 }}>
                            YOUR TAKEAWAYS
                        </Typography>
                        <Box sx={{ mt: 1 }}>
                            {marvel.fullContent.takeaways.map((takeaway, i) => (
                                <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                                    <CheckCircle sx={{ color: '#10B981', fontSize: 18 }} />
                                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)' }}>
                                        {takeaway}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    </Box>

                    <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', my: 3 }} />

                    {/* Impact */}
                    <Box
                        sx={{
                            p: 3,
                            borderRadius: 2,
                            background: 'linear-gradient(135deg, rgba(124, 77, 255, 0.2) 0%, rgba(94, 53, 177, 0.1) 100%)',
                            border: '1px solid rgba(124, 77, 255, 0.3)',
                        }}
                    >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                            <TrendingUp sx={{ color: '#7C4DFF' }} />
                            <Typography variant="body1" sx={{ fontWeight: 700, color: 'white' }}>
                                The Impact: {marvel.valuation} Valuation
                            </Typography>
                        </Box>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.8)' }}>
                            {marvel.fullContent.impact}
                        </Typography>
                    </Box>
                </Box>
            </DialogContent>
        </Dialog>
    );
};

const EngineeringMarvels = () => {
    const navigate = useNavigate();
    const [selectedMarvel, setSelectedMarvel] = useState(null);

    const totalValuation = ENGINEERING_MARVELS.reduce((acc, m) => {
        const val = parseFloat(m.valuation.replace(/[^0-9.]/g, ''));
        return acc + (isNaN(val) ? 0 : val);
    }, 0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header */}
            <Box sx={{ mb: 4 }}>
                <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>
                    Engineering Marvels
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 700 }}>
                    Case studies of how billion-dollar companies solved the exact problems you are learning about.
                    Each marvel is linked to a specific chapter in your curriculum.
                </Typography>
            </Box>

            {/* Stats */}
            <Box
                sx={{
                    display: 'flex',
                    gap: 4,
                    mb: 4,
                    p: 3,
                    bgcolor: 'rgba(124, 77, 255, 0.05)',
                    borderRadius: 3,
                    border: '1px solid rgba(124, 77, 255, 0.1)',
                    flexWrap: 'wrap',
                }}
            >
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                        {ENGINEERING_MARVELS.length}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">Case Studies</Typography>
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                        ${Math.round(totalValuation)}T+
                    </Typography>
                    <Typography variant="caption" color="text.secondary">Combined Valuation</Typography>
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                        36+
                    </Typography>
                    <Typography variant="caption" color="text.secondary">Key Innovations</Typography>
                </Box>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: 'primary.main' }}>
                        36+
                    </Typography>
                    <Typography variant="caption" color="text.secondary">Takeaways</Typography>
                </Box>
            </Box>

            {/* Marvel Grid */}
            <Grid container spacing={3}>
                {ENGINEERING_MARVELS.map((marvel) => (
                    <Grid item xs={12} sm={6} lg={4} key={marvel.id}>
                        <MarvelCard marvel={marvel} onClick={() => setSelectedMarvel(marvel)} />
                    </Grid>
                ))}
            </Grid>

            {/* Detail Modal */}
            <MarvelDetailModal
                marvel={selectedMarvel}
                open={!!selectedMarvel}
                onClose={() => setSelectedMarvel(null)}
            />
        </motion.div>
    );
};

export default EngineeringMarvels;
