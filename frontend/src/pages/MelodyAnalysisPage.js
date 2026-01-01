import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Box, Paper, AppBar, Toolbar, CircularProgress, Alert, FormControlLabel, Checkbox, List, ListItem, ListItemText, IconButton } from '@mui/material';
import axios from 'axios';
import FileUpload from '../components/FileUpload';
import MelodyResults from '../components/MelodyResults';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import DeleteIcon from '@mui/icons-material/Delete';

const API_URL = 'http://localhost:5000';

function MelodyAnalysisPage() {
  const navigate = useNavigate();
  const [audioFile, setAudioFile] = useState(null);
  const [referenceFiles, setReferenceFiles] = useState([]);
  const [useReference, setUseReference] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);

  const handleFileSelect = (file) => {
    setAudioFile(file);
    setResults(null);
    setError(null);
  };

  const handleReferenceSelect = (file) => {
    setReferenceFiles(prev => [...prev, file]);
  };

  const handleRemoveReference = (index) => {
    setReferenceFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleAnalyze = async () => {
    if (!audioFile) return;

    setAnalyzing(true);
    setError(null);

    const formData = new FormData();
    formData.append('audio', audioFile);
    
    if (useReference && referenceFiles.length > 0) {
      referenceFiles.forEach(file => {
        formData.append('references', file);
      });
    }

    try {
      const response = await axios.post(`${API_URL}/api/analyze/melody`, formData, {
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
      link.setAttribute('download', `melody_analysis_${Date.now()}.txt`);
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
            Melody Analysis
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          <Typography variant="h4" gutterBottom>
            Melody & Singing Analysis
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Upload your singing recording to analyze pitch accuracy, tone quality, and melody
          </Typography>

          <FileUpload onFileSelect={handleFileSelect} label="Upload Your Singing" />

          <FormControlLabel
            control={<Checkbox checked={useReference} onChange={(e) => setUseReference(e.target.checked)} />}
            label="Compare with reference tracks (upload multiple to find best match)"
            sx={{ mt: 2 }}
          />

          {useReference && (
            <Box sx={{ mt: 2 }}>
              <FileUpload onFileSelect={handleReferenceSelect} label="Add Reference Track" />
              
              {referenceFiles.length > 0 && (
                <Paper variant="outlined" sx={{ mt: 2, p: 2 }}>
                  <Typography variant="subtitle2" gutterBottom>
                    Reference Tracks ({referenceFiles.length})
                  </Typography>
                  <List dense>
                    {referenceFiles.map((file, index) => (
                      <ListItem
                        key={index}
                        secondaryAction={
                          <IconButton edge="end" onClick={() => handleRemoveReference(index)}>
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
            </Box>
          )}

          {audioFile && (
            <Box sx={{ mt: 3, textAlign: 'center' }}>
              <Typography variant="body2" gutterBottom>
                Selected: {audioFile.name}
              </Typography>
              {useReference && referenceFiles.length > 0 && (
                <Typography variant="body2" gutterBottom color="primary">
                  Will compare with {referenceFiles.length} reference track(s)
                </Typography>
              )}
              <Button
                variant="contained"
                size="large"
                onClick={handleAnalyze}
                disabled={analyzing}
                sx={{ mt: 2 }}
              >
                {analyzing ? <CircularProgress size={24} /> : 'Analyze Melody'}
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
              <MelodyResults results={results} />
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

export default MelodyAnalysisPage;
