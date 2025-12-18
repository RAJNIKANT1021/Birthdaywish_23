import { useState, useRef, useEffect } from 'react'
import { Box, IconButton, Tooltip, Fab } from '@mui/material'
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import MusicOffIcon from '@mui/icons-material/MusicOff';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import PauseIcon from '@mui/icons-material/Pause';

import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Message from './components/Message';
import Surprise from './components/Surprise';
import Entrance from './components/Entrance';
import Sparkles from './components/Sparkles';

function App() {
    const [playing, setPlaying] = useState(false);
    const [entered, setEntered] = useState(false);
    const [autoScrolling, setAutoScrolling] = useState(false);
    const audioRef = useRef(new Audio('/music.mp3'));
    const scrollInterval = useRef(null);

    const toggleMusic = () => {
        if (playing) {
            audioRef.current.pause();
        } else {
            audioRef.current.play().catch(e => console.log("Audio play failed:", e));
        }
        setPlaying(!playing);
    };

    const handleStart = () => {
        setEntered(true);
        audioRef.current.play().then(() => setPlaying(true)).catch(e => console.log("Audio play failed:", e));
    };

    const toggleAutoScroll = () => {
        if (autoScrolling) {
            clearInterval(scrollInterval.current);
            setAutoScrolling(false);
        } else {
            setAutoScrolling(true);
            scrollInterval.current = setInterval(() => {
                window.scrollBy({ top: 1, behavior: 'auto' }); // Very smooth slow scroll
                if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
                    clearInterval(scrollInterval.current);
                    setAutoScrolling(false);
                }
            }, 20); // Adjust speed here (lower ms = faster)
        }
    };

    // Ensure audio loops
    audioRef.current.loop = true;

    // Cleanup scroll on unmount
    useEffect(() => {
        return () => clearInterval(scrollInterval.current);
    }, []);

    if (!entered) {
        return <Entrance onStart={handleStart} />;
    }

    return (
        <Box sx={{ bgcolor: '#121212', minHeight: '100vh', color: 'text.primary', overflowX: 'hidden' }}>

            {/* <Sparkles /> */}

            {/* Controls */}
            <Box sx={{ position: 'fixed', top: 20, right: 20, zIndex: 1000, display: 'flex', gap: 2 }}>
                <Tooltip title={autoScrolling ? "Stop Auto-Scroll" : "Start Auto-Scroll (Cinema Mode)"}>
                    <Fab
                        color="secondary"
                        size="medium"
                        onClick={toggleAutoScroll}
                        sx={{ boxShadow: '0 0 15px rgba(255, 64, 129, 0.5)' }}
                    >
                        {autoScrolling ? <PauseIcon /> : <PlayArrowIcon />}
                    </Fab>
                </Tooltip>

                <Tooltip title={playing ? "Pause Music" : "Play Music"}>
                    <IconButton
                        onClick={toggleMusic}
                        sx={{
                            bgcolor: 'rgba(255,255,255,0.1)',
                            backdropFilter: 'blur(5px)',
                            '&:hover': { bgcolor: 'rgba(255,255,255,0.2)' }
                        }}
                    >
                        {playing ? <MusicNoteIcon color="primary" /> : <MusicOffIcon color="disabled" />}
                    </IconButton>
                </Tooltip>
            </Box>

            <Hero />
            {/* Gallery now includes Quotes mixed in */}
            <Gallery />
            <Message />
            <Surprise />

        </Box>
    )
}

export default App
