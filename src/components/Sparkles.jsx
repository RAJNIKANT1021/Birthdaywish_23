import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';

const Sparkle = ({ delay, style }) => (
    <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{
            opacity: [0, 1, 0],
            scale: [0, 1.2, 0],
            y: [-20, -50]
        }}
        transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: delay,
            ease: "easeInOut"
        }}
        style={{
            position: 'absolute',
            width: 4,
            height: 4,
            borderRadius: '50%',
            backgroundColor: 'white',
            boxShadow: '0 0 10px 2px rgba(255, 255, 255, 0.4)',
            ...style
        }}
    />
);

const Balloon = ({ delay, color, left }) => (
    <motion.div
        initial={{ y: '110vh', opacity: 0.8 }}
        animate={{ y: '-10vh' }}
        transition={{
            duration: 15 + Math.random() * 10,
            repeat: Infinity,
            delay: delay,
            ease: "linear"
        }}
        style={{
            position: 'fixed',
            left: left,
            zIndex: 0, // Behind content
            fontSize: '2rem',
            filter: 'drop-shadow(0 0 10px rgba(0,0,0,0.3))'
        }}
    >
        <span style={{ color: color }}>🎈</span>
    </motion.div>
);

const Sparkles = () => {
    // Generate random positions
    const sprinkles = Array.from({ length: 30 }).map((_, i) => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        delay: Math.random() * 5
    }));

    const balloons = Array.from({ length: 10 }).map((_, i) => ({
        left: `${Math.random() * 100}%`,
        delay: Math.random() * 20,
        color: ['#FF4081', '#FF80AB', '#F50057'][Math.floor(Math.random() * 3)]
    }));

    return (
        <Box sx={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1, overflow: 'hidden' }}>
            {sprinkles.map((s, i) => (
                <Sparkle key={`s-${i}`} delay={s.delay} style={{ left: s.left, top: s.top }} />
            ))}
            {balloons.map((b, i) => (
                <Balloon key={`b-${i}`} delay={b.delay} left={b.left} color={b.color} />
            ))}
        </Box>
    );
};

export default Sparkles;
