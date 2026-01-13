import { createTheme } from '@mui/material/styles';

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#5E35B1',
            light: '#EDE7F6',
            dark: '#4527A0',
            contrastText: '#FFFFFF',
        },
        secondary: {
            main: '#7C4DFF',
            light: '#B388FF',
            dark: '#651FFF',
        },
        background: {
            default: '#FAFAFA',
            paper: '#FFFFFF',
        },
        text: {
            primary: '#1A1A2E',
            secondary: '#64748B',
        },
        success: { main: '#10B981' },
        warning: { main: '#F59E0B' },
        error: { main: '#EF4444' },
        divider: 'rgba(0, 0, 0, 0.06)',
    },
    typography: {
        fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
        h1: { fontWeight: 800, fontSize: '2.5rem', letterSpacing: '-0.02em', lineHeight: 1.2 },
        h2: { fontWeight: 700, fontSize: '2rem', letterSpacing: '-0.01em' },
        h3: { fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.01em' },
        h4: { fontWeight: 600, fontSize: '1.25rem' },
        h5: { fontWeight: 600, fontSize: '1.1rem' },
        h6: { fontWeight: 600, fontSize: '1rem' },
        body1: { fontSize: '0.95rem', lineHeight: 1.6 },
        body2: { fontSize: '0.875rem', lineHeight: 1.5, color: '#64748B' },
        caption: { fontSize: '0.75rem', fontWeight: 500, letterSpacing: '0.02em' },
        button: { textTransform: 'none', fontWeight: 600, fontSize: '0.875rem' },
    },
    shape: {
        borderRadius: 12,
    },
    shadows: [
        'none',
        '0 1px 2px rgba(0,0,0,0.04)',
        '0 2px 4px rgba(0,0,0,0.04)',
        '0 4px 8px rgba(0,0,0,0.04)',
        '0 6px 12px rgba(0,0,0,0.05)',
        '0 8px 16px rgba(0,0,0,0.06)',
        '0 12px 24px rgba(0,0,0,0.08)',
        '0 16px 32px rgba(0,0,0,0.1)',
        ...Array(17).fill('0 16px 32px rgba(0,0,0,0.1)'),
    ],
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    borderRadius: 10,
                    padding: '10px 20px',
                    boxShadow: 'none',
                    '&:hover': { boxShadow: '0 4px 12px rgba(94, 53, 177, 0.2)' },
                },
                contained: {
                    background: 'linear-gradient(135deg, #5E35B1 0%, #7C4DFF 100%)',
                },
            },
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 16,
                    border: '1px solid rgba(0,0,0,0.04)',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.03)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                        boxShadow: '0 12px 40px rgba(94, 53, 177, 0.12)',
                        transform: 'translateY(-4px)',
                    },
                },
            },
        },
        MuiChip: {
            styleOverrides: {
                root: { fontWeight: 600, fontSize: '0.7rem' },
            },
        },
        MuiLinearProgress: {
            styleOverrides: {
                root: { borderRadius: 10, height: 8 },
                bar: { borderRadius: 10 },
            },
        },
    },
});

export default theme;
