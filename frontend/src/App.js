import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme/theme';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import PhaseDetail from './pages/PhaseDetail';
import EngineeringMarvels from './pages/EngineeringMarvels';

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <BrowserRouter>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Dashboard />} />
                        <Route path="/phase/:phaseId" element={<PhaseDetail />} />
                        <Route path="/marvels" element={<EngineeringMarvels />} />
                    </Routes>
                </Layout>
            </BrowserRouter>
        </ThemeProvider>
    );
}

export default App;
