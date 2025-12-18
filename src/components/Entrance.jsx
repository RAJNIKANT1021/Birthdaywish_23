import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';
import PlayCircleFilledIcon from '@mui/icons-material/PlayCircleFilled';

const Entrance = ({ onStart }) => {
    return (
        <Box sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            zIndex: 9999,
            background: 'radial-gradient(circle at center, #2d1b2e 0%, #000 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
            >
                <Typography variant="h1" sx={{
                    fontFamily: 'Dancing Script, cursive',
                    color: 'white',
                    mb: 4,
                    textShadow: '0 0 30px #FF4081'
                }}>
                    For Khushi ❤️
                </Typography>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
            >
                <Button
                    variant="contained"
                    size="large"
                    color="primary"
                    startIcon={<PlayCircleFilledIcon />}
                    onClick={onStart}
                    sx={{
                        borderRadius: 50,
                        px: 6,
                        py: 2,
                        fontSize: '1.2rem',
                        boxShadow: '0 0 20px rgba(255, 64, 129, 0.4)',
                        background: 'linear-gradient(45deg, #FF4081 30%, #F50057 90%)'
                    }}
                >
                    Open Gift 🎁
                </Button>
            </motion.div>

            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', mt: 3 }}>
                (Tap to start the magic & music)
            </Typography>
        </Box>
    );
};

export default Entrance;
