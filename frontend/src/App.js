import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import HomePage from './pages/HomePage';
import VoiceAnalysisPage from './pages/VoiceAnalysisPage';
import MelodyAnalysisPage from './pages/MelodyAnalysisPage';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#66bb6a',
      light: '#81c784',
      dark: '#4caf50',
    },
    secondary: {
      main: '#26a69a',
      light: '#4db6ac',
      dark: '#00897b',
    },
    background: {
      default: '#f1f8f4',
      paper: '#ffffff',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/voice-analysis" element={<VoiceAnalysisPage />} />
          <Route path="/melody-analysis" element={<MelodyAnalysisPage />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
