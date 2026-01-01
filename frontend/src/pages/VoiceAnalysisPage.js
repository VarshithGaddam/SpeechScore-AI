import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Box, Paper, AppBar, Toolbar, CircularProgress, Alert, List, ListItem, ListItemText, IconButton } from '@mui/material';
import axios from 'axios';
import FileUpload from '../components/FileUpload';
import VoiceResults from '../components/VoiceResults';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';

const API_URL = 'http://localhost:5000';

function VoiceAnalysisPage() {
  const navigate = useNavigate();
  const [audioFiles, setAudioFiles] = useState([]);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleFileSelect = (file) => {
    setAudioFiles(prev => [...prev, file]);
    setResults(null);
    setError(null);
  };

  const handleRemoveFile = (index) => {
    setAudioFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleAnalyze = async () => {
    if (audioFiles.length === 0) return;

    setAnalyzing(true);
    setError(null);

    const formData = new FormData();
    audioFiles.forEach(file => {
      formData.append('audios', file);
    });

    try {
      const response = await axios.post(`${API_URL}/api/analyze/voice`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setResults(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Analysis failed. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  const handleDownloadReport = async () => {
    try {
      const response = await axios.post(`${API_URL}/api/download-report`, results, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `voice_analysis_${Date.now()}.txt`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert('Failed to download report');
    }
  };

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Button color="inherit" startIcon={<ArrowBackIcon />} onClick={() => navigate('/')}>
            Back
          </Button>
          <Typography variant="h6" sx={{ flexGrow: 1, ml: 2 }}>
            Voice Analysis
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            Voice & Speech Analysis
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Upload one or multiple speech recordings to analyze and compare performance
          </Typography>

          <FileUpload onFileSelect={handleFileSelect} label="Add Voice Recording" />

          {audioFiles.length > 0 && (
            <Paper variant="outlined" sx={{ mt: 2, p: 2 }}>
              <Typography variant="subtitle2" gutterBottom>
                Selected Files ({audioFiles.length})
              </Typography>
              <List dense>
                {audioFiles.map((file, index) => (
                  <ListItem
                    key={index}
                    secondaryAction={
                      <IconButton edge="end" onClick={() => handleRemoveFile(index)}>
                        <DeleteIcon />
                      </IconButton>
                    }
                  >
                    <ListItemText primary={file.name} />
                  </ListItem>
                ))}
              </List>
            </Paper>
          )}

          {audioFiles.length > 0 && (
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              {audioFiles.length > 1 && (
                <Typography variant="body2" gutterBottom color="primary">
                  Will analyze and rank {audioFiles.length} recordings
                </Typography>
              )}
              <Button
                variant="contained"
                size="large"
                onClick={handleAnalyze}
                disabled={analyzing}
                sx={{ mt: 2 }}
              >
                {analyzing ? <CircularProgress size={24} /> : 'Analyze Voice'}
              </Button>
            </Box>
          )}

          {error && (
            <Alert severity="error" sx={{ mt: 3 }}>
              {error}
            </Alert>
          )}

          {results && (
            <Box sx={{ mt: 4 }}>
              <VoiceResults results={results} />
              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Button variant="outlined" onClick={handleDownloadReport}>
                  Download Report
                </Button>
              </Box>
            </Box>
          )}
        </Paper>
      </Container>
    </>
  );
}

export default VoiceAnalysisPage;
