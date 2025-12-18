import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import { motion } from 'framer-motion';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

const Hero = () => {
    return (
        <Box
            sx={{
                height: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                background: 'linear-gradient(135deg, #1a1a1a 0%, #2d1b2e 100%)',
                color: 'white',
                textAlign: 'center'
            }}
        >
            {/* Floating Particles/Hearts can be added here with separate component or CSS */}

            <Container maxWidth="md" sx={{ zIndex: 2 }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                >
                    <Typography variant="h1" sx={{
                        fontSize: { xs: '2.5rem', sm: '3.5rem', md: '5rem' },
                        background: '-webkit-linear-gradient(45deg, #FF4081 30%, #FF80AB 90%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        mb: 2
                    }}>
                        Happy 23rd Birthday,<br /> Khushi 🎂
                    </Typography>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1 }}
                >
                    <Typography variant="h5" sx={{
                        mb: { xs: 2, md: 4 },
                        fontWeight: 300,
                        fontStyle: 'italic',
                        opacity: 0.9,
                        fontSize: { xs: '1.1rem', md: '1.5rem' },
                        px: 2
                    }}>
                        "This website is just a small gift for someone who means everything to me."
                    </Typography>

                    <Button
                        variant="outlined"
                        color="primary"
                        size="large"
                        endIcon={<ArrowDownwardIcon />}
                        sx={{
                            borderRadius: 50,
                            px: 4,
                            py: 1.5,
                            borderWidth: 2,
                            '&:hover': { borderWidth: 2 }
                        }}
                        onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        Scroll for Magic
                    </Button>
                </motion.div>
            </Container>
        </Box>
    );
};

export default Hero;
