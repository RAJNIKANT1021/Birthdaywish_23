import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './styles/global.css'
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material'

const theme = createTheme({
    typography: {
        fontFamily: 'Poppins, sans-serif',
        h1: { fontFamily: 'Dancing Script, cursive' },
        h2: { fontFamily: 'Dancing Script, cursive' },
        h3: { fontFamily: 'Dancing Script, cursive' },
    },
    palette: {
        mode: 'dark',
        primary: {
            main: '#ff4081', // Pink for love
        },
        secondary: {
            main: '#f50057',
        },
        background: {
            default: '#121212',
            paper: '#1e1e1e',
        }
    },
});

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <App />
        </ThemeProvider>
    </React.StrictMode>,
)
