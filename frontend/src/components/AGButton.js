import React from 'react';
import { Button } from '@mui/material';
import { motion } from 'framer-motion';

const AGButton = ({ children, sx, ...props }) => {
    return (
        <Button
            component={motion.button}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
            sx={{
                ...sx,
            }}
            {...props}
        >
            {children}
        </Button>
    );
};

export default AGButton;
