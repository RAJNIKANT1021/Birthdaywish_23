import React from 'react';
import { Box, Typography, Container } from '@mui/material';
import { motion, useScroll, useTransform } from 'framer-motion';

const quotes = [
    "In all the world, there is no heart for me like yours. In all the world, there is no love for you like mine.",
    "I look at you and see the rest of my life in front of my eyes.",
    "You are my today and all of my tomorrows.",
    "Every love story is beautiful, but ours is my favorite."
];

const QuoteItem = ({ text, index }) => (
    <Box sx={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        py: 10
    }}>
        <motion.div
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ margin: "-20%" }}
        >
            <Typography variant="h3" align="center" sx={{
                fontFamily: 'Dancing Script, cursive',
                color: 'rgba(255,255,255,0.9)',
                maxWidth: 'md',
                lineHeight: 1.6,
                textShadow: '0 0 30px rgba(255, 64, 129, 0.3)'
            }}>
                "{text}"
            </Typography>
        </motion.div>
    </Box>
);

const Quotes = () => {
    return (
        <Box sx={{
            py: 10,
            background: 'linear-gradient(to bottom, #121212, #1a0f1a, #121212)',
            overflow: 'hidden'
        }}>
            <Container maxWidth="lg">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1.5 }}
                >
                    <Typography variant="overline" display="block" align="center" sx={{ letterSpacing: 4, color: 'secondary.main', mb: 5 }}>
                        WORDS FROM THE HEART
                    </Typography>
                </motion.div>

                {quotes.map((quote, index) => (
                    <QuoteItem key={index} text={quote} index={index} />
                ))}
            </Container>
        </Box>
    );
};

export default Quotes;
