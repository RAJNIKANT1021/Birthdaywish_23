import React, { useEffect, useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import ReplayIcon from '@mui/icons-material/Replay';

const Surprise = () => {
    const [triggered, setTriggered] = useState(false);

    const triggerConfetti = () => {
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const random = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    };

    return (
        <Box sx={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'radial-gradient(circle, #2d1b2e 0%, #000 100%)',
            color: 'white',
            textAlign: 'center',
            overflow: 'hidden'
        }}>
            <motion.div
                onViewportEnter={() => {
                    if (!triggered) {
                        triggerConfetti();
                        setTriggered(true);
                    }
                }}
                viewport={{ once: true }}
            >
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", bounce: 0.5, duration: 1 }}
                >
                    <Typography variant="h1" sx={{ color: '#FF4081', mb: 4, textShadow: '0 0 20px rgba(255, 64, 129, 0.5)' }}>
                        Happy Birthday<br />My Love ❤️
                    </Typography>
                </motion.div>

                <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    startIcon={<ReplayIcon />}
                    onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        setTriggered(false); // Reset to re-trigger? Maybe just scroll is enough.
                    }}
                    sx={{
                        mt: 4,
                        px: 6,
                        py: 2,
                        fontSize: '1.2rem',
                        borderRadius: 50,
                        boxShadow: '0 0 20px rgba(255, 64, 129, 0.4)'
                    }}
                >
                    Replay Memories
                </Button>
            </motion.div>
        </Box>
    );
};

export default Surprise;
