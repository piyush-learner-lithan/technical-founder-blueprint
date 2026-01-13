import React from 'react';
import { Card } from '@mui/material';
import { motion } from 'framer-motion';

const AGCard = ({ children, sx, ...props }) => {
    return (
        <Card
            component={motion.div}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            sx={{
                cursor: 'pointer',
                ...sx,
            }}
            {...props}
        >
            {children}
        </Card>
    );
};

export default AGCard;
