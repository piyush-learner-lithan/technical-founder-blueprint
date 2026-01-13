import React from 'react';
import { TextField } from '@mui/material';
import { motion } from 'framer-motion';

const AGInput = (props) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
        >
            <TextField
                {...props}
                fullWidth
                variant="outlined"
                sx={{
                    '& .MuiOutlinedInput-root': {
                        borderRadius: '12px',
                        transition: 'all 0.3s ease',
                        '&:hover fieldset': {
                            borderColor: 'primary.main',
                        },
                        '&.Mui-focused': {
                            transform: 'scale(1.01)'
                        }
                    }
                }}
            />
        </motion.div>
    );
};

export default AGInput;
