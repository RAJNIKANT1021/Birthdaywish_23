import React, { useState, useEffect } from 'react';
import { Box, Typography, Container } from '@mui/material';
import { motion } from 'framer-motion';

const Message = () => {
    const text = "Khushi, no matter where life takes us, I hope you always remember how special you are to me. You bring so much light into my world, and I am endlessly grateful for you. Here's to 23 years of YOU. ❤️";
    const [displayedText, setDisplayedText] = useState("");
    const [startTyping, setStartTyping] = useState(false);

    useEffect(() => {
        if (startTyping && displayedText.length < text.length) {
            const timeout = setTimeout(() => {
                setDisplayedText(text.slice(0, displayedText.length + 1));
            }, 50); // Typing speed
            return () => clearTimeout(timeout);
        }
    }, [displayedText, startTyping]);

    return (
        <Box sx={{
            minHeight: '80vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: '#000',
            color: 'white',
            textAlign: 'center',
            py: 10
        }}>
            <Container maxWidth="md">
                <motion.div
                    onViewportEnter={() => setStartTyping(true)}
                    viewport={{ once: true, amount: 0.5 }}
                >
                    <Typography variant="h3" sx={{
                        fontFamily: 'Dancing Script, cursive',
                        lineHeight: 1.6,
                        opacity: 0.9,
                        fontSize: { xs: '1.5rem', md: '3rem' }
                    }}>
                        "{displayedText}"
                        <motion.span
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                        >|</motion.span>
                    </Typography>
                </motion.div>
            </Container>
        </Box>
    );
};

export default Message;
