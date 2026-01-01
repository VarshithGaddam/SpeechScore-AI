import React, { useState } from 'react';
import { Box, Typography, Grid, Card, CardContent, Divider, Chip, LinearProgress, Accordion, AccordionSummary, AccordionDetails, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Alert } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, AreaChart, Area, ComposedChart, Line, Cell, LineChart, Legend } from 'recharts';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

function VoiceResults({ results }) {
  console.log('VoiceResults received:', results);
  
  // Check if multiple files - look for all_analyses array or is_multiple flag
  const isMultipleFiles = (results.is_multiple === true) || 
                          (results.all_analyses && Array.isArray(results.all_analyses) && results.all_analyses.length > 1);
  
  console.log('Is multiple files:', isMultipleFiles);
  
  if (isMultipleFiles) {
    return <MultipleVoiceResults results={results} />;
  }
  
  // Single file analysis - could be from top_analysis or direct results
  const analysisData = results.top_analysis || results;
  const { pacing, pitch, volume, vocal_quality, spectral_features, energy_features, formants, rhythm, metadata, ai_insights } = analysisData;

  const pacingData = [
    { name: 'Tempo (BPM)', value: pacing.tempo_bpm },
    { name: 'Speech Rate', value: pacing.speech_rate * 10 },
    { name: 'WPM', value: pacing.words_per_minute }
  ];

  const pitchData = [
    { name: 'Mean', value: pitch.mean },
    { name: 'Min', value: pitch.min },
    { name: 'Max', value: pitch.max }
  ];

  const formantData = [
    { name: 'F1', value: formants.f1_mean },
    { name: 'F2', value: formants.f2_mean },
    { name: 'F3', value: formants.f3_mean }
  ];

  const radarData = [
    { metric: 'Pitch Variation', value: Math.min(pitch.std / 10, 100) },
    { metric: 'Volume Stability', value: Math.min((1 - volume.std) * 100, 100) },
    { metric: 'Speech Fluency', value: Math.min(pacing.speech_rate * 20, 100) },
    { metric: 'Vocal Quality (HNR)', value: Math.min(vocal_quality.hnr * 5, 100) },
    { metric: 'Articulation', value: Math.min(pacing.articulation_rate * 15, 100) },
    { metric: 'Rhythm Strength', value: Math.min(rhythm.rhythm_strength * 10, 100) }
  ];

  const spectralComparisonData = [
    { name: 'Centroid', value: spectral_features.spectral_centroid_mean / 50 },
    { name: 'Rolloff', value: spectral_features.spectral_rolloff_mean / 50 },
    { name: 'Bandwidth', value: spectral_features.spectral_bandwidth_mean / 50 }
  ];

  const qualityScoreData = [
    { category: 'Jitter', score: Math.max(0, 100 - vocal_quality.jitter_local * 10000), color: '#66bb6a' },
    { category: 'Shimmer', score: Math.max(0, 100 - vocal_quality.shimmer_local * 1000), color: '#26a69a' },
    { category: 'HNR', score: Math.min(vocal_quality.hnr * 5, 100), color: '#81c784' }
  ];

  const pauseAnalysisData = [
    { metric: 'Speech Time', value: pacing.total_speech_time, color: '#66bb6a' },
    { metric: 'Pause Time', value: (metadata.duration - pacing.total_speech_time), color: '#ffb74d' }
  ];

  const getPerformanceLevel = (score) => {
    if (score >= 80) return { label: 'Excellent', color: 'success' };
    if (score >= 60) return { label: 'Good', color: 'primary' };
    if (score >= 40) return { label: 'Fair', color: 'warning' };
    return { label: 'Needs Improvement', color: 'error' };
  };

  const overallScore = Math.round(
    (Math.min(pitch.std / 10, 100) +
    Math.min((1 - volume.std) * 100, 100) +
    Math.min(pacing.speech_rate * 20, 100) +
    Math.min(vocal_quality.hnr * 5, 100)) / 4
  );

  const performanceLevel = getPerformanceLevel(overallScore);

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
        Comprehensive Voice Analysis Results
      </Typography>

      {/* Overall Score Card */}
      <Card sx={{ mb: 3, background: 'linear-gradient(135deg, #66bb6a 0%, #26a69a 100%)', color: 'white' }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h6">Overall Performance Score</Typography>
              <Box display="flex" alignItems="center" gap={2} mt={2}>
                <Typography variant="h2" fontWeight="bold">{overallScore}</Typography>
                <Box>
                  <Chip 
                    label={performanceLevel.label} 
                    color={performanceLevel.color}
                    icon={<CheckCircleIcon />}
                    sx={{ fontSize: '1rem', py: 2 }}
                  />
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    Based on pitch, volume, fluency, and vocal quality
                  </Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <LinearProgress 
                variant="determinate" 
                value={overallScore} 
                sx={{ height: 20, borderRadius: 10, bgcolor: 'rgba(255,255,255,0.3)' }}
              />
              <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
                {overallScore >= 80 ? '🎉 Outstanding!' : overallScore >= 60 ? '👍 Well done!' : '💪 Keep practicing!'}
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {metadata && (
        <Card sx={{ mb: 3, bgcolor: 'primary.light', color: 'white' }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={6} md={3}>
                <Typography variant="caption">Duration</Typography>
                <Typography variant="h6">{metadata.duration.toFixed(2)}s</Typography>
              </Grid>
              <Grid item xs={6} md={3}>
                <Typography variant="caption">Sample Rate</Typography>
                <Typography variant="h6">{metadata.sample_rate} Hz</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="caption">File</Typography>
                <Typography variant="body2">{metadata.filename}</Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      )}

      <Grid container spacing={3}>
        {/* Pacing & Fluency */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Pacing & Fluency</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Words Per Minute</Typography>
                  <Typography variant="h5" color="primary">{pacing.words_per_minute.toFixed(0)}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Speech Rate</Typography>
                  <Typography variant="h5">{pacing.speech_rate.toFixed(2)} syl/s</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Articulation Rate</Typography>
                  <Typography variant="h6">{pacing.articulation_rate.toFixed(2)} syl/s</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Tempo</Typography>
                  <Typography variant="h6">{pacing.tempo_bpm.toFixed(1)} BPM</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Total Pauses</Typography>
                  <Typography variant="h6">{pacing.total_pauses}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Pause %</Typography>
                  <Typography variant="h6">{pacing.pause_percentage.toFixed(1)}%</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Est. Words</Typography>
                  <Typography variant="h6">{pacing.estimated_words}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Est. Syllables</Typography>
                  <Typography variant="h6">{pacing.estimated_syllables}</Typography>
                </Grid>
              </Grid>
              <ResponsiveContainer width="100%" height={200} style={{ marginTop: 16 }}>
                <BarChart data={pacingData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#66bb6a" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Pitch Characteristics */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Pitch Characteristics</Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Mean Pitch</Typography>
                <Typography variant="h5">{pitch.mean.toFixed(1)} Hz</Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Pitch Range</Typography>
                <Typography variant="h5">{pitch.min.toFixed(1)} - {pitch.max.toFixed(1)} Hz</Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Variation</Typography>
                <Typography variant="h5">{pitch.std.toFixed(1)} Hz</Typography>
                {pitch.monotonic && <Chip label="Monotonic Speech" size="small" color="warning" />}
              </Box>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={pitchData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#26a69a" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Vocal Quality - Jitter & Shimmer */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Vocal Quality (Jitter & Shimmer)</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">Jitter Local</Typography>
                  <Typography variant="h6">{(vocal_quality.jitter_local * 100).toFixed(3)}%</Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={Math.min(vocal_quality.jitter_local * 1000, 100)} 
                    color={vocal_quality.jitter_local < 0.01 ? "success" : "warning"}
                    sx={{ mt: 1 }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Jitter RAP</Typography>
                  <Typography variant="body1">{(vocal_quality.jitter_rap * 100).toFixed(3)}%</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Jitter PPQ5</Typography>
                  <Typography variant="body1">{(vocal_quality.jitter_ppq5 * 100).toFixed(3)}%</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">Shimmer Local</Typography>
                  <Typography variant="h6">{(vocal_quality.shimmer_local * 100).toFixed(3)}%</Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={Math.min(vocal_quality.shimmer_local * 100, 100)} 
                    color={vocal_quality.shimmer_local < 0.05 ? "success" : "warning"}
                    sx={{ mt: 1 }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Shimmer APQ3</Typography>
                  <Typography variant="body1">{(vocal_quality.shimmer_apq3 * 100).toFixed(3)}%</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Shimmer APQ5</Typography>
                  <Typography variant="body1">{(vocal_quality.shimmer_apq5 * 100).toFixed(3)}%</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">HNR (Harmonics-to-Noise Ratio)</Typography>
                  <Typography variant="h6">{vocal_quality.hnr.toFixed(2)} dB</Typography>
                  <Chip 
                    label={vocal_quality.hnr > 15 ? "Excellent" : vocal_quality.hnr > 10 ? "Good" : "Needs Improvement"} 
                    size="small" 
                    color={vocal_quality.hnr > 15 ? "success" : vocal_quality.hnr > 10 ? "primary" : "warning"}
                    sx={{ mt: 1 }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Formants */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Formant Frequencies</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={4}>
                  <Typography variant="body2" color="text.secondary">F1</Typography>
                  <Typography variant="h6">{formants.f1_mean.toFixed(0)} Hz</Typography>
                  <Typography variant="caption">±{formants.f1_std.toFixed(0)}</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="body2" color="text.secondary">F2</Typography>
                  <Typography variant="h6">{formants.f2_mean.toFixed(0)} Hz</Typography>
                  <Typography variant="caption">±{formants.f2_std.toFixed(0)}</Typography>
                </Grid>
                <Grid item xs={4}>
                  <Typography variant="body2" color="text.secondary">F3</Typography>
                  <Typography variant="h6">{formants.f3_mean.toFixed(0)} Hz</Typography>
                  <Typography variant="caption">±{formants.f3_std.toFixed(0)}</Typography>
                </Grid>
              </Grid>
              <ResponsiveContainer width="100%" height={200} style={{ marginTop: 16 }}>
                <BarChart data={formantData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#66bb6a" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Spectral Features */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Spectral Features</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Spectral Centroid</Typography>
                  <Typography variant="h6">{spectral_features.spectral_centroid_mean.toFixed(0)} Hz</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Spectral Rolloff</Typography>
                  <Typography variant="h6">{spectral_features.spectral_rolloff_mean.toFixed(0)} Hz</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Bandwidth</Typography>
                  <Typography variant="body1">{spectral_features.spectral_bandwidth_mean.toFixed(0)} Hz</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Flatness</Typography>
                  <Typography variant="body1">{spectral_features.spectral_flatness_mean.toFixed(4)}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">Zero Crossing Rate</Typography>
                  <Typography variant="body1">{spectral_features.zero_crossing_rate_mean.toFixed(4)}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Energy & Dynamics */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Energy & Dynamics</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">RMS Energy</Typography>
                  <Typography variant="h6">{energy_features.rms_energy_mean.toFixed(4)}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Dynamic Range</Typography>
                  <Typography variant="h6">{energy_features.dynamic_range.toFixed(4)}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">Energy Variation</Typography>
                  <Typography variant="body1">{energy_features.energy_std.toFixed(2)}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Pause Analysis Visualization */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Speech vs Pause Time</Typography>
              <Divider sx={{ mb: 2 }} />
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={pauseAnalysisData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="metric" type="category" />
                  <Tooltip />
                  <Bar dataKey="value" fill="#66bb6a">
                    {pauseAnalysisData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" color="text.secondary">
                  Pause Efficiency: {pacing.pause_percentage.toFixed(1)}%
                </Typography>
                <LinearProgress 
                  variant="determinate" 
                  value={100 - pacing.pause_percentage} 
                  color={pacing.pause_percentage < 20 ? "success" : pacing.pause_percentage < 40 ? "primary" : "warning"}
                  sx={{ mt: 1 }}
                />
              </Box>
            </CardContent>
          </Card>
        </Grid>

        {/* Vocal Quality Score Comparison */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Vocal Quality Scores</Typography>
              <Divider sx={{ mb: 2 }} />
              <ResponsiveContainer width="100%" height={250}>
                <ComposedChart data={qualityScoreData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="category" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#66bb6a">
                    {qualityScoreData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                  <Line type="monotone" dataKey="score" stroke="#2e7d32" strokeWidth={2} />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Spectral Features Comparison */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Spectral Analysis</Typography>
              <Divider sx={{ mb: 2 }} />
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={spectralComparisonData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="value" stroke="#66bb6a" fill="#81c784" fillOpacity={0.6} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Advanced Metrics Accordion */}
        <Grid item xs={12}>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">📊 Advanced Metrics & Insights</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle2" color="text.secondary">Speaking Rate Analysis</Typography>
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2">
                          {pacing.words_per_minute < 120 ? '🐢 Slow pace' : 
                           pacing.words_per_minute < 160 ? '✅ Optimal pace' : 
                           '🚀 Fast pace'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Ideal range: 120-160 WPM
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle2" color="text.secondary">Pitch Expressiveness</Typography>
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2">
                          {pitch.monotonic ? '😐 Monotonic' : 
                           pitch.std > 50 ? '🎭 Very expressive' : 
                           '😊 Moderately expressive'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Variation: {pitch.std.toFixed(1)} Hz
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Card variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle2" color="text.secondary">Voice Health Indicator</Typography>
                      <Box sx={{ mt: 2 }}>
                        <Typography variant="body2">
                          {vocal_quality.hnr > 15 ? '💚 Excellent' : 
                           vocal_quality.hnr > 10 ? '💛 Good' : 
                           '🧡 Needs care'}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          HNR: {vocal_quality.hnr.toFixed(2)} dB
                        </Typography>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </AccordionDetails>
          </Accordion>
        </Grid>

        {/* AI Insights Section */}
        {ai_insights && (
          <Grid item xs={12}>
            <Card sx={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={2} mb={2}>
                  <Typography variant="h5">🤖 AI-Powered Insights</Typography>
                  <Chip label={`${ai_insights.overall_assessment.confidence}% Confidence`} sx={{ bgcolor: 'rgba(255,255,255,0.3)', color: 'white' }} />
                </Box>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Card sx={{ bgcolor: 'rgba(255,255,255,0.95)' }}>
                      <CardContent>
                        <Typography variant="h6" color="primary" gutterBottom>Overall Assessment</Typography>
                        <Typography variant="h4" color="secondary">{ai_insights.overall_assessment.level}</Typography>
                        <Typography variant="body1" sx={{ mt: 1 }}>{ai_insights.overall_assessment.summary}</Typography>
                        <LinearProgress 
                          variant="determinate" 
                          value={ai_insights.overall_assessment.score} 
                          sx={{ mt: 2, height: 10, borderRadius: 5 }}
                          color="secondary"
                        />
                      </CardContent>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Card sx={{ bgcolor: 'rgba(255,255,255,0.95)' }}>
                      <CardContent>
                        <Typography variant="h6" color="primary" gutterBottom>Progress Prediction</Typography>
                        <Typography variant="body1">
                          <strong>Timeline:</strong> {ai_insights.progress_prediction.timeline}
                        </Typography>
                        <Typography variant="body1" sx={{ mt: 1 }}>
                          <strong>Goal:</strong> {ai_insights.progress_prediction.goal}
                        </Typography>
                        <Chip 
                          label={`${ai_insights.progress_prediction.confidence} confidence`}
                          color="primary"
                          size="small"
                          sx={{ mt: 2 }}
                        />
                      </CardContent>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Card sx={{ bgcolor: 'rgba(255,255,255,0.95)' }}>
                      <CardContent>
                        <Typography variant="h6" color="success.main" gutterBottom>💪 Your Strengths</Typography>
                        {ai_insights.strengths.map((strength, idx) => (
                          <Box key={idx} display="flex" gap={1} mb={1}>
                            <CheckCircleIcon color="success" />
                            <Typography variant="body2">{strength}</Typography>
                          </Box>
                        ))}
                      </CardContent>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Card sx={{ bgcolor: 'rgba(255,255,255,0.95)' }}>
                      <CardContent>
                        <Typography variant="h6" color="warning.main" gutterBottom>🎯 Areas to Improve</Typography>
                        {ai_insights.areas_for_improvement.map((item, idx) => (
                          <Box key={idx} mb={2}>
                            <Typography variant="body2" fontWeight="bold">{item.area}</Typography>
                            <Typography variant="caption" color="text.secondary">{item.issue} → {item.target}</Typography>
                            <Chip label={item.priority} size="small" color={item.priority === 'high' ? 'error' : 'warning'} sx={{ ml: 1 }} />
                          </Box>
                        ))}
                      </CardContent>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Accordion sx={{ bgcolor: 'rgba(255,255,255,0.95)' }}>
                      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography variant="h6">💡 Personalized Tips & Exercises</Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Quick Tips</Typography>
                            {ai_insights.personalized_tips.map((tip, idx) => (
                              <Typography key={idx} variant="body2" sx={{ mb: 1 }}>• {tip}</Typography>
                            ))}
                          </Grid>
                          <Grid item xs={12} md={6}>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Practice Exercises</Typography>
                            {ai_insights.practice_exercises.map((exercise, idx) => (
                              <Box key={idx} mb={2}>
                                <Typography variant="body2" fontWeight="bold">{exercise.name}</Typography>
                                <Typography variant="caption">{exercise.description}</Typography>
                                <Typography variant="caption" display="block" color="text.secondary">
                                  {exercise.duration} • {exercise.frequency}
                                </Typography>
                              </Box>
                            ))}
                          </Grid>
                        </Grid>
                      </AccordionDetails>
                    </Accordion>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
        )}

        {/* Key Insights */}
        <Grid item xs={12}>
          <Card sx={{ bgcolor: 'info.light' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>💡 Key Insights & Recommendations</Typography>
              <Grid container spacing={2}>
                {pacing.words_per_minute < 120 && (
                  <Grid item xs={12} md={6}>
                    <Box display="flex" gap={1}>
                      <TrendingUpIcon color="primary" />
                      <Typography variant="body2">
                        <strong>Pace:</strong> Consider speaking slightly faster to maintain engagement (current: {pacing.words_per_minute.toFixed(0)} WPM)
                      </Typography>
                    </Box>
                  </Grid>
                )}
                {pacing.words_per_minute > 180 && (
                  <Grid item xs={12} md={6}>
                    <Box display="flex" gap={1}>
                      <TrendingDownIcon color="warning" />
                      <Typography variant="body2">
                        <strong>Pace:</strong> Try slowing down for better clarity (current: {pacing.words_per_minute.toFixed(0)} WPM)
                      </Typography>
                    </Box>
                  </Grid>
                )}
                {pitch.monotonic && (
                  <Grid item xs={12} md={6}>
                    <Box display="flex" gap={1}>
                      <TrendingUpIcon color="primary" />
                      <Typography variant="body2">
                        <strong>Expression:</strong> Add more pitch variation to sound more engaging and natural
                      </Typography>
                    </Box>
                  </Grid>
                )}
                {vocal_quality.hnr < 10 && (
                  <Grid item xs={12} md={6}>
                    <Box display="flex" gap={1}>
                      <CheckCircleIcon color="warning" />
                      <Typography variant="body2">
                        <strong>Voice Health:</strong> Consider vocal warm-ups and hydration to improve voice quality
                      </Typography>
                    </Box>
                  </Grid>
                )}
                {pacing.pause_percentage > 40 && (
                  <Grid item xs={12} md={6}>
                    <Box display="flex" gap={1}>
                      <TrendingUpIcon color="primary" />
                      <Typography variant="body2">
                        <strong>Fluency:</strong> Reduce pauses for better flow (current: {pacing.pause_percentage.toFixed(1)}% pause time)
                      </Typography>
                    </Box>
                  </Grid>
                )}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Overall Performance Radar */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom textAlign="center">Overall Performance Analysis</Typography>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar name="Score" dataKey="value" stroke="#66bb6a" fill="#66bb6a" fillOpacity={0.6} />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default VoiceResults;


// Component for multiple file comparison
function MultipleVoiceResults({ results }) {
  const { all_analyses, leaderboard, top_performer } = results;
  const [selectedFile, setSelectedFile] = useState(0);

  // Prepare comparison data for line graphs
  const comparisonData = {
    wpm: all_analyses.map(a => ({
      name: a.filename.substring(0, 20),
      value: a.analysis.pacing.words_per_minute
    })),
    pitch: all_analyses.map(a => ({
      name: a.filename.substring(0, 20),
      mean: a.analysis.pitch.mean,
      std: a.analysis.pitch.std
    })),
    hnr: all_analyses.map(a => ({
      name: a.filename.substring(0, 20),
      value: a.analysis.vocal_quality.hnr
    })),
    jitter: all_analyses.map(a => ({
      name: a.filename.substring(0, 20),
      value: a.analysis.vocal_quality.jitter_local * 1000
    })),
    scores: all_analyses.map(a => ({
      name: a.filename.substring(0, 20),
      score: a.overall_score
    }))
  };

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
        Multi-Speaker Voice Analysis Comparison
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        <Typography variant="body2">
          📊 <strong>Comparison View:</strong> Scroll down to see line graphs comparing all speakers. 
          Click on any speaker in the leaderboard or use the chips below to view their individual detailed analysis.
        </Typography>
      </Alert>

      {/* Leaderboard */}
      <Card sx={{ mb: 3, bgcolor: 'primary.main', color: 'white' }}>
        <CardContent>
          <Box display="flex" alignItems="center" gap={2} mb={2}>
            <EmojiEventsIcon sx={{ fontSize: 40 }} />
            <Box>
              <Typography variant="h6">Top Performer: {top_performer}</Typography>
              <Typography variant="h3" sx={{ mt: 1 }}>
                {leaderboard[0].overall_score}/100
              </Typography>
            </Box>
          </Box>
          <LinearProgress 
            variant="determinate" 
            value={leaderboard[0].overall_score} 
            sx={{ height: 10, borderRadius: 5, bgcolor: 'rgba(255,255,255,0.3)' }}
          />
          
          <Box sx={{ mt: 3 }}>
            <Typography variant="h6" gutterBottom>Performance Leaderboard</Typography>
            <TableContainer component={Paper} sx={{ bgcolor: 'rgba(255,255,255,0.95)' }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell><strong>Rank</strong></TableCell>
                    <TableCell><strong>Speaker</strong></TableCell>
                    <TableCell align="right"><strong>Performance</strong></TableCell>
                    <TableCell align="right"><strong>Score</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {leaderboard.map((entry, index) => (
                    <TableRow 
                      key={index}
                      onClick={() => setSelectedFile(index)}
                      sx={{ 
                        bgcolor: index === selectedFile ? 'primary.light' : index === 0 ? 'success.light' : 'inherit',
                        cursor: 'pointer',
                        '&:hover': { bgcolor: 'action.hover' }
                      }}
                    >
                      <TableCell>
                        {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}`}
                      </TableCell>
                      <TableCell>{entry.filename}</TableCell>
                      <TableCell align="right">
                        <LinearProgress 
                          variant="determinate" 
                          value={entry.overall_score} 
                          sx={{ height: 8, borderRadius: 4 }}
                          color={entry.overall_score >= 80 ? 'success' : entry.overall_score >= 60 ? 'primary' : 'warning'}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Chip 
                          label={`${entry.overall_score}/100`}
                          color={entry.overall_score >= 80 ? 'success' : entry.overall_score >= 60 ? 'primary' : 'warning'}
                          size="small"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </CardContent>
      </Card>

      {/* Comparison Charts */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Overall Performance Comparison</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={comparisonData.scores}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="score" stroke="#66bb6a" strokeWidth={3} name="Overall Score" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Words Per Minute Comparison</Typography>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={comparisonData.wpm}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#26a69a" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Voice Quality (HNR) Comparison</Typography>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={comparisonData.hnr}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#66bb6a" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Pitch Characteristics Comparison</Typography>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={comparisonData.pitch}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="mean" stroke="#66bb6a" strokeWidth={2} name="Mean Pitch" />
                  <Line type="monotone" dataKey="std" stroke="#26a69a" strokeWidth={2} name="Variation" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Jitter (Stability) Comparison</Typography>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={comparisonData.jitter}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#ff9800" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
              <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
                Lower values indicate better stability
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Individual Analysis Tabs */}
      <Box sx={{ mt: 4 }}>
        <Divider sx={{ mb: 3 }} />
        <Alert severity="success" sx={{ mb: 2 }}>
          <Typography variant="body2">
            👇 <strong>Individual Detailed Analysis:</strong> Click on any chip below to view complete metrics for that speaker
          </Typography>
        </Alert>
        <Typography variant="h5" gutterBottom>
          Detailed Analysis: {all_analyses[selectedFile].filename}
        </Typography>
        <Box sx={{ mb: 3 }}>
          {all_analyses.map((analysis, index) => (
            <Chip
              key={index}
              label={`${index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : ''} ${analysis.filename.substring(0, 30)}`}
              onClick={() => setSelectedFile(index)}
              color={index === selectedFile ? 'primary' : 'default'}
              variant={index === selectedFile ? 'filled' : 'outlined'}
              sx={{ m: 0.5, fontSize: '0.9rem', py: 2 }}
            />
          ))}
        </Box>
        <VoiceResults results={all_analyses[selectedFile].analysis} />
      </Box>
    </Box>
  );
}
