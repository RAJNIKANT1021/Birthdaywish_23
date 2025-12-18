import React from 'react';
import { Box, Typography, Grid, Card, CardContent } from '@mui/material';
import { motion } from 'framer-motion';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CakeIcon from '@mui/icons-material/Cake';

const InfoCard = ({ icon, title, text, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay }}
        viewport={{ once: true }}
    >
        <Card sx={{
            height: '100%',
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(10px)',
            borderRadius: 4,
            border: '1px solid rgba(255,255,255,0.1)',
            transition: 'transform 0.3s ease-in-out',
            '&:hover': {
                transform: 'translateY(-10px)',
                boxShadow: '0 10px 30px rgba(255, 64, 129, 0.3)'
            }
        }}>
            <CardContent sx={{ textAlign: 'center', p: 4 }}>
                <Box sx={{ color: 'primary.main', mb: 2 }}>
                    {icon}
                </Box>
                <Typography variant="h5" gutterBottom component="div" sx={{ fontWeight: 'bold' }}>
                    {title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                    {text}
                </Typography>
            </CardContent>
        </Card>
    </motion.div>
);

const About = () => {
    return (
        <Box sx={{ py: 10, px: 2, bgcolor: '#121212' }}>
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <Typography variant="h2" align="center" gutterBottom sx={{ mb: 6, color: 'white' }}>
                    About You ✨
                </Typography>
            </motion.div>

            <Grid container spacing={4} justifyContent="center" maxWidth="lg" sx={{ mx: 'auto' }}>
                <Grid item xs={12} sm={6} md={3}>
                    <InfoCard
                        icon={<AutoAwesomeIcon fontSize="large" />}
                        title="The Star"
                        text="Name: Khushi"
                        delay={0.2}
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <InfoCard
                        icon={<CakeIcon fontSize="large" />}
                        title="Age"
                        text="23 Beautiful Years"
                        delay={0.4}
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <InfoCard
                        icon={<FavoriteIcon fontSize="large" />}
                        title="Meaning"
                        text="You mean everything to me."
                        delay={0.6}
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <InfoCard
                        icon={<AutoAwesomeIcon fontSize="large" />}
                        title="Traits"
                        text="Kindness, Smile, Laughter"
                        delay={0.8}
                    />
                </Grid>
            </Grid>
        </Box>
    );
};

export default About;
