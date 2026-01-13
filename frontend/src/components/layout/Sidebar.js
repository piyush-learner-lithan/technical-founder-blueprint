import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    Drawer,
    List,
    ListItem,
    ListItemIcon,
    ListItemText,
    Typography,
    Box,
    Avatar,
    Divider,
    LinearProgress,
} from '@mui/material';
import {
    Dashboard as DashboardIcon,
    School,
    Science,
    Code,
    Cloud,
    Psychology,
    Logout,
    AutoAwesome,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const drawerWidth = 260;

const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Engineering Marvels', icon: <Science />, path: '/marvels' },
    { text: 'Playground', icon: <Code />, path: '/playground' },
    { text: 'AI Mentor', icon: <Psychology />, path: '/mentor' },
];

const Sidebar = () => {
    const location = useLocation();

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                '& .MuiDrawer-paper': {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    border: 'none',
                    background: 'linear-gradient(180deg, #FFFFFF 0%, #F8F5FF 100%)',
                    px: 2,
                    py: 3,
                },
            }}
        >
            {/* Logo */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 4, px: 1 }}>
                <Box
                    component={motion.div}
                    whileHover={{ rotate: 5, scale: 1.05 }}
                    sx={{
                        width: 42,
                        height: 42,
                        background: 'linear-gradient(135deg, #5E35B1 0%, #7C4DFF 100%)',
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 4px 12px rgba(94, 53, 177, 0.3)',
                    }}
                >
                    <AutoAwesome sx={{ color: 'white', fontSize: 22 }} />
                </Box>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1.1, color: '#1A1A2E' }}>
                        Technical
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#5E35B1', fontWeight: 600 }}>
                        Founder Blueprint
                    </Typography>
                </Box>
            </Box>

            {/* Progress Card */}
            <Box
                sx={{
                    mx: 0.5,
                    mb: 3,
                    p: 2,
                    borderRadius: 2,
                    bgcolor: 'rgba(94, 53, 177, 0.08)',
                }}
            >
                <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
                    OVERALL PROGRESS
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.5, mt: 0.5, mb: 1 }}>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: '#5E35B1' }}>0%</Typography>
                    <Typography variant="caption" color="text.secondary">complete</Typography>
                </Box>
                <LinearProgress
                    variant="determinate"
                    value={0}
                    sx={{
                        height: 6,
                        borderRadius: 3,
                        bgcolor: 'rgba(94, 53, 177, 0.1)',
                        '& .MuiLinearProgress-bar': {
                            bgcolor: '#5E35B1',
                            borderRadius: 3,
                        },
                    }}
                />
                <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                    0 of 35 chapters
                </Typography>
            </Box>

            {/* Navigation */}
            <Typography variant="caption" sx={{ px: 1.5, mb: 1, color: 'text.secondary', fontWeight: 600 }}>
                MENU
            </Typography>
            <List sx={{ px: 0.5 }}>
                {menuItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    return (
                        <ListItem
                            key={item.text}
                            component={NavLink}
                            to={item.path}
                            sx={{
                                borderRadius: 2,
                                mb: 0.5,
                                py: 1.2,
                                px: 1.5,
                                textDecoration: 'none',
                                position: 'relative',
                                overflow: 'hidden',
                                bgcolor: isActive ? 'primary.light' : 'transparent',
                                '&::before': isActive ? {
                                    content: '""',
                                    position: 'absolute',
                                    left: 0,
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    width: 4,
                                    height: '60%',
                                    borderRadius: '0 4px 4px 0',
                                    bgcolor: 'primary.main',
                                } : {},
                                '&:hover': {
                                    bgcolor: isActive ? 'primary.light' : 'rgba(94, 53, 177, 0.04)',
                                },
                                transition: 'all 0.2s ease',
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    color: isActive ? 'primary.main' : 'text.secondary',
                                    minWidth: 36,
                                }}
                            >
                                {item.icon}
                            </ListItemIcon>
                            <ListItemText
                                primary={item.text}
                                primaryTypographyProps={{
                                    fontWeight: isActive ? 600 : 500,
                                    fontSize: '0.9rem',
                                    color: isActive ? 'primary.dark' : 'text.secondary',
                                }}
                            />
                        </ListItem>
                    );
                })}
            </List>

            {/* Bottom Section */}
            <Box sx={{ mt: 'auto', px: 1 }}>
                <Divider sx={{ mb: 2 }} />
                <Box
                    sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        p: 1.5,
                        borderRadius: 2,
                        bgcolor: 'rgba(0,0,0,0.02)',
                    }}
                >
                    <Avatar
                        sx={{
                            width: 36,
                            height: 36,
                            bgcolor: 'primary.main',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                        }}
                    >
                        P
                    </Avatar>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                            Piyush
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                            Phase 0 • Beginner
                        </Typography>
                    </Box>
                    <Logout sx={{ color: 'text.secondary', fontSize: 18, cursor: 'pointer', '&:hover': { color: 'error.main' } }} />
                </Box>
            </Box>
        </Drawer>
    );
};

export default Sidebar;
