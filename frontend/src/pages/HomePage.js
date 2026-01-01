import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Typography, Button, Box, Card, CardContent, Grid, AppBar, Toolbar } from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import MusicNoteIcon from '@mui/icons-material/MusicNote';
import AssessmentIcon from '@mui/icons-material/Assessment';
import DownloadIcon from '@mui/icons-material/Download';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import TouchAppIcon from '@mui/icons-material/TouchApp';

function HomePage() {
  const navigate = useNavigate();

  const features = [
    { icon: <ShowChartIcon sx={{ fontSize: 50 }} />, title: 'AI-Powered Precision', description: 'Advanced algorithms analyze pitch, tone, pacing, and vocal quality' },
    { icon: <TouchAppIcon sx={{ fontSize: 50 }} />, title: 'Versatile Application', description: 'Perfect for singers, speakers, voice coaches, and language learners' },
    { icon: <DownloadIcon sx={{ fontSize: 50 }} />, title: 'Downloadable Reports', description: 'Export detailed analysis reports for future reference' },
    { icon: <AssessmentIcon sx={{ fontSize: 50 }} />, title: 'Engaging Visuals', description: 'Interactive charts and graphs make data easy to understand' },
    { icon: <MicIcon sx={{ fontSize: 50 }} />, title: 'User-Friendly Interface', description: 'Simple upload process with instant, comprehensive results' },
    { icon: <MusicNoteIcon sx={{ fontSize: 50 }} />, title: 'Melody Comparison', description: 'Compare your singing with reference tracks for accuracy' }
  ];

  return (
    <>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            SpeechScore AI
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 8, mb: 8 }}>
        <Box textAlign="center" mb={6}>
          <Typography variant="h2" gutterBottom fontWeight="bold">
            SpeechScore AI
          </Typography>
          <Typography variant="h5" color="text.secondary" gutterBottom>
            AI-Powered Audio Analysis for Voice & Melody
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2, mb: 4 }}>
            Upload your audio and get instant, detailed feedback on your vocal performance
          </Typography>
        </Box>

        <Grid container spacing={3} mb={6}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ height: '100%', textAlign: 'center', p: 2 }}>
                <CardContent>
                  <Box color="primary.main" mb={2}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box textAlign="center">
          <Typography variant="h4" gutterBottom>
            Choose Your Analysis Type
          </Typography>
          <Grid container spacing={4} justifyContent="center" sx={{ mt: 2 }}>
            <Grid item xs={12} md={5}>
              <Card sx={{ p: 4, cursor: 'pointer', '&:hover': { boxShadow: 6 } }} onClick={() => navigate('/voice-analysis')}>
                <MicIcon sx={{ fontSize: 80, color: 'primary.main' }} />
                <Typography variant="h5" gutterBottom sx={{ mt: 2 }}>
                  Voice Analysis
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Analyze speech patterns, pacing, pitch, volume, and vocal quality
                </Typography>
                <Button variant="contained" sx={{ mt: 3 }} fullWidth>
                  Start Voice Analysis
                </Button>
              </Card>
            </Grid>
            <Grid item xs={12} md={5}>
              <Card sx={{ p: 4, cursor: 'pointer', '&:hover': { boxShadow: 6 } }} onClick={() => navigate('/melody-analysis')}>
                <MusicNoteIcon sx={{ fontSize: 80, color: 'secondary.main' }} />
                <Typography variant="h5" gutterBottom sx={{ mt: 2 }}>
                  Melody Analysis
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Analyze singing pitch accuracy, tone quality, and melody comparison
                </Typography>
                <Button variant="contained" color="secondary" sx={{ mt: 3 }} fullWidth>
                  Start Melody Analysis
                </Button>
              </Card>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </>
  );
}

export default HomePage;
