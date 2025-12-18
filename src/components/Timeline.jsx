import React from 'react';
import { Box, Typography, Card, CardContent, Avatar } from '@mui/material';
import { motion } from 'framer-motion';
import { timelineData } from '../data/timeline';

const TimelineItem = ({ data, index }) => (
    <Box sx={{ display: 'flex', mb: 4, position: 'relative' }}>
        {/* Line */}
        {index !== timelineData.length - 1 && (
            <Box sx={{
                position: 'absolute',
                left: 20,
                top: 40,
                bottom: -20,
                borderLeft: '2px dashed rgba(255, 64, 129, 0.3)',
                zIndex: 0
            }} />
        )}

        <Box sx={{ mr: 2, zIndex: 1 }}>
            <Avatar sx={{ bgcolor: 'secondary.main', width: 40, height: 40 }}>
                {data.icon}
            </Avatar>
        </Box>
        <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            viewport={{ once: true }}
            style={{ width: '100%' }}
        >
            <Card sx={{ bgcolor: 'rgba(255,255,255,0.05)', borderRadius: 2 }}>
                <CardContent>
                    <Typography variant="overline" color="secondary.light">
                        {data.date}
                    </Typography>
                    <Typography variant="h6" component="div">
                        {data.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {data.description}
                    </Typography>
                </CardContent>
            </Card>
        </motion.div>
    </Box>
);

const Timeline = () => {
    return (
        <Box sx={{ py: 10, px: 2, maxWidth: 800, mx: 'auto', bgcolor: '#121212' }}>
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <Typography variant="h2" align="center" gutterBottom sx={{ mb: 6, color: 'white' }}>
                    Our Journey 💌
                </Typography>
            </motion.div>

            <Box>
                {timelineData.map((item, index) => (
                    <TimelineItem key={index} data={item} index={index} />
                ))}
            </Box>
        </Box>
    );
};

export default Timeline;
