import React, { useState } from 'react';
import { Box, Typography, Modal, IconButton, Backdrop, Fade } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { motion, useScroll, useTransform } from 'framer-motion';
import { images as placeholderImages } from '../data/images';

// Dynamically import all images from src/assets/memories
const localImages = import.meta.glob('../assets/memories/*.{png,jpg,jpeg,svg}', { eager: true, as: 'url' });
const localImageList = Object.values(localImages).map(url => ({
    img: url,
    title: 'Memory'
}));

// Dynamically import videos from src/assets/videos
const localVideos = import.meta.glob('../assets/videos/*.{mp4,webm}', { eager: true, as: 'url' });
const localVideoList = Object.values(localVideos).map(url => ({
    img: url, // using 'img' key for consistency, processed as video
    type: 'video',
    title: 'Video Memory'
}));

// Combine: local images, local videos, placeholders
const rawItems = [...localImageList, ...localVideoList, ...placeholderImages];

const mixedContent = [];
const quotes = [
    "You are my today and all of my tomorrows.",
    "I look at you and see the rest of my life in front of my eyes.",
    "Every love story is beautiful, but ours is my favorite.",
    "In all the world, there is no heart for me like yours.",
    "I saw that you were perfect, and so I loved you.",
    "Together is my favorite place to be."
];

let quoteIndex = 0;
// Interleave logic
rawItems.forEach((item, index) => {
    // If it's already a video object, use it directly, else assume image
    const contentItem = item.type === 'video' ? item : { type: 'image', ...item };

    mixedContent.push(contentItem);

    // Inject quote every 5 items
    if ((index + 1) % 5 === 0 && quoteIndex < quotes.length) {
        mixedContent.push({ type: 'quote', text: quotes[quoteIndex] });
        quoteIndex++;
    }
});

import { useTheme, useMediaQuery } from '@mui/material';

const Gallery = () => {
    const [open, setOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState(null);
    const { scrollY } = useScroll();
    const theme = useTheme();

    // Responsive Breakpoints
    const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // < 600px
    const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md')); // 600px - 900px

    // Determine Column Count
    let columnCount = 4;
    if (isMobile) columnCount = 1;
    else if (isTablet) columnCount = 2;

    // Parallax logic: Reduce or disable on mobile for better UX/Layout
    const useParallax = !isMobile;
    const y1 = useTransform(scrollY, [0, 2000], [0, useParallax ? -200 : 0]);
    const y2 = useTransform(scrollY, [0, 2000], [0, useParallax ? 200 : 0]);
    const y3 = useTransform(scrollY, [0, 2000], [0, useParallax ? -100 : 0]);
    const y4 = useTransform(scrollY, [0, 2000], [0, useParallax ? 300 : 0]);

    // Dynamic columns array based on count
    const columns = Array.from({ length: columnCount }, () => []);
    mixedContent.forEach((item, i) => {
        columns[i % columnCount].push(item);
    });

    // Select transforms based on column count (mapping logical columns to transforms)
    // For 1 column, we just use y1 (which is 0 movement if disabled).
    // For 2 columns, use y1, y2. 
    // For 4, use all.
    const activeTransforms = [y1, y2, y3, y4].slice(0, columnCount);

    const handleOpen = (item) => {
        if (item.type === 'quote' || item.type === 'video') return;
        setSelectedImage(item);
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSelectedImage(null);
    };

    return (
        <Box id="gallery" sx={{ py: 10, px: 2, bgcolor: 'transparent', overflow: 'hidden' }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
            >
                <Typography
                    variant={isMobile ? "h4" : "h2"}
                    align="center"
                    gutterBottom
                    sx={{ mb: 6, color: 'white', textShadow: '0 0 20px #FF4081', px: 2 }}
                >
                    Moments, Motion & Memories 📸
                </Typography>
            </motion.div>

            <Box sx={{
                display: 'flex',
                gap: 2,
                maxWidth: 1600,
                mx: 'auto',
                alignItems: 'flex-start',
                justifyContent: 'center'
            }}>
                {activeTransforms.map((y, colIndex) => (
                    <motion.div
                        key={colIndex}
                        style={{ y, width: `${100 / columnCount}%` }}
                    >
                        {columns[colIndex].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                viewport={{ margin: "50px" }}
                                style={{ marginBottom: 16 }}
                            >
                                {item.type === 'quote' ? (
                                    <Box sx={{
                                        p: isMobile ? 3 : 4,
                                        bgcolor: 'rgba(255, 64, 129, 0.1)',
                                        border: '1px solid rgba(255, 64, 129, 0.3)',
                                        borderRadius: 4,
                                        height: '100%',
                                        textAlign: 'center',
                                        backdropFilter: 'blur(5px)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        minHeight: isMobile ? 180 : 250
                                    }}>
                                        <Typography
                                            variant={isMobile ? "h6" : "h5"}
                                            sx={{ fontFamily: 'Dancing Script, cursive', color: '#ff80ab' }}
                                        >
                                            "{item.text}"
                                        </Typography>
                                    </Box>
                                ) : item.type === 'video' ? (
                                    <Box
                                        sx={{
                                            position: 'relative',
                                            borderRadius: 4,
                                            overflow: 'hidden',
                                            boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
                                        }}
                                    >
                                        <video
                                            src={item.img} // URL is stored in img property
                                            autoPlay
                                            muted
                                            loop
                                            playsInline
                                            style={{
                                                display: 'block',
                                                width: '100%',
                                                height: 'auto',
                                                objectFit: 'cover'
                                            }}
                                        />
                                    </Box>
                                ) : (
                                    <Box
                                        onClick={() => handleOpen(item)}
                                        sx={{
                                            position: 'relative',
                                            borderRadius: 4,
                                            overflow: 'hidden',
                                            cursor: 'pointer',
                                            '&:hover img': { filter: 'brightness(1.1)' }
                                        }}
                                    >
                                        <img
                                            src={`${item.img}?w=500&fit=crop&auto=format`}
                                            alt={item.title}
                                            loading="lazy"
                                            style={{
                                                display: 'block',
                                                width: '100%',
                                                height: 'auto',
                                                borderRadius: 16
                                            }}
                                        />
                                    </Box>
                                )}
                            </motion.div>
                        ))}
                    </motion.div>
                ))}
            </Box>

            <Modal
                open={open}
                onClose={handleClose}
                closeAfterTransition
                slots={{ backdrop: Backdrop }}
                slotProps={{
                    backdrop: {
                        timeout: 500,
                        style: { backgroundColor: 'rgba(0, 0, 0, 0.9)' }
                    },
                }}
            >
                <Fade in={open}>
                    <Box sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        outline: 'none',
                        textAlign: 'center',
                        maxWidth: '90vw',
                        maxHeight: '90vh',
                    }}>
                        <IconButton
                            onClick={handleClose}
                            sx={{
                                position: 'absolute',
                                top: -50,
                                right: 0,
                                color: 'white'
                            }}
                        >
                            <CloseIcon fontSize="large" />
                        </IconButton>
                        {selectedImage && (
                            <img
                                src={selectedImage.img}
                                alt={selectedImage.title}
                                style={{
                                    maxWidth: '100%',
                                    maxHeight: '85vh',
                                    borderRadius: 8,
                                    boxShadow: '0 0 20px rgba(255,255,255,0.2)'
                                }}
                            />
                        )}
                        <Typography variant="h6" sx={{ color: 'white', mt: 2 }}>
                            {selectedImage?.title}
                        </Typography>
                    </Box>
                </Fade>
            </Modal>
        </Box>
    );
};

export default Gallery;
