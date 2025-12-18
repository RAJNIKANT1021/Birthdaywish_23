import React, { useState } from 'react';
import { Box, Typography, Grid, Card, CardContent } from '@mui/material';
import { motion } from 'framer-motion';
import { wishes } from '../data/wishes';

const WishCard = ({ wish, index }) => {
    const [flipped, setFlipped] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.05 }}
            viewport={{ once: true }}
            style={{ perspective: 1000 }}
            onClick={() => setFlipped(!flipped)}
        >
            <motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.6 }}
                style={{
                    position: 'relative',
                    width: '100%',
                    height: 150,
                    transformStyle: 'preserve-3d',
                    cursor: 'pointer'
                }}
            >
                {/* Front */}
                <Card sx={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'primary.main',
                    color: 'white',
                    borderRadius: 3
                }}>
                    <Typography variant="h3" component="div">
                        {index + 1}
                    </Typography>
                </Card>

                {/* Back */}
                <Card sx={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: 'white',
                    color: 'text.primary',
                    borderRadius: 3,
                    p: 2
                }}>
                    <Typography variant="subtitle1" align="center" sx={{ fontWeight: 'bold' }}>
                        {wish}
                    </Typography>
                </Card>
            </motion.div>
        </motion.div>
    );
};

const Wishes = () => {
    return (
        <Box sx={{ py: 10, px: 2, bgcolor: '#121212' }}>
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <Typography variant="h2" align="center" gutterBottom sx={{ mb: 6, color: 'white' }}>
                    23 Wishes for You 🎁
                </Typography>
            </motion.div>

            <Grid container spacing={2} justifyContent="center" maxWidth="lg" sx={{ mx: 'auto' }}>
                {wishes.map((wish, index) => (
                    <Grid item xs={6} sm={4} md={2.4} key={index}>
                        <WishCard wish={wish} index={index} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default Wishes;
