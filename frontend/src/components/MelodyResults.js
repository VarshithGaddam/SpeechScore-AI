import React from 'react';
import { Box, Typography, Grid, Card, CardContent, Divider, LinearProgress, Chip, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Line, ComposedChart } from 'recharts';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningIcon from '@mui/icons-material/Warning';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

function MelodyResults({ results }) {
  const { pitch_accuracy, tone_quality, vibrato, dynamics, timbre, harmonic_content, note_transitions, melody_comparison, all_comparisons, top_match, metadata, ai_insights } = results;

  const pitchData = [
    { name: 'Mean Pitch', value: pitch_accuracy.mean_pitch },
    { name: 'Stability', value: pitch_accuracy.pitch_stability }
  ];

  const toneData = [
    { name: 'Spectral Centroid', value: tone_quality.spectral_centroid_mean / 100 },
    { name: 'Rolloff', value: tone_quality.spectral_rolloff_mean / 100 },
    { name: 'Bandwidth', value: tone_quality.spectral_bandwidth_mean / 100 }
  ];

  const voicedData = [
    { name: 'Voiced', value: pitch_accuracy.voiced_percentage },
    { name: 'Unvoiced', value: 100 - pitch_accuracy.voiced_percentage }
  ];

  const COLORS = ['#66bb6a', '#26a69a'];

  const performanceMetrics = [
    { name: 'Pitch Stability', value: Math.min(100 - pitch_accuracy.pitch_stability, 100), target: 80 },
    { name: 'Tone Quality', value: tone_quality.timbre_consistency * 100, target: 70 },
    { name: 'Harmonic Content', value: harmonic_content.harmonic_percentage, target: 75 },
    { name: 'Volume Control', value: dynamics.volume_control * 100, target: 70 },
    { name: 'Transition Smoothness', value: note_transitions.transition_smoothness * 100, target: 60 }
  ];

  const overallMelodyScore = Math.round(
    performanceMetrics.reduce((sum, metric) => sum + metric.value, 0) / performanceMetrics.length
  );

  const getScoreLevel = (score) => {
    if (score >= 80) return { label: 'Excellent', color: 'success', emoji: '🌟' };
    if (score >= 65) return { label: 'Good', color: 'primary', emoji: '👍' };
    if (score >= 50) return { label: 'Fair', color: 'warning', emoji: '💪' };
    return { label: 'Needs Practice', color: 'error', emoji: '📚' };
  };

  const scoreLevel = getScoreLevel(overallMelodyScore);

  const radarData = [
    { metric: 'Pitch Accuracy', value: Math.min(100 - pitch_accuracy.pitch_stability, 100) },
    { metric: 'Tone Quality', value: tone_quality.timbre_consistency * 100 },
    { metric: 'Harmonic Content', value: Math.min(harmonic_content.harmonic_percentage, 100) },
    { metric: 'Volume Control', value: dynamics.volume_control * 100 },
    { metric: 'Transition Smoothness', value: note_transitions.transition_smoothness * 100 },
    { metric: 'Voiced Clarity', value: pitch_accuracy.voiced_percentage }
  ];

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
        Comprehensive Melody Analysis Results
      </Typography>

      {/* Overall Melody Score */}
      <Card sx={{ mb: 3, background: 'linear-gradient(135deg, #26a69a 0%, #66bb6a 100%)', color: 'white' }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={8}>
              <Box display="flex" alignItems="center" gap={2}>
                <MusicNoteIcon sx={{ fontSize: 50 }} />
                <Box>
                  <Typography variant="h6">Overall Melody Performance</Typography>
                  <Box display="flex" alignItems="baseline" gap={2} mt={1}>
                    <Typography variant="h2" fontWeight="bold">{overallMelodyScore}</Typography>
                    <Chip 
                      label={`${scoreLevel.emoji} ${scoreLevel.label}`}
                      color={scoreLevel.color}
                      sx={{ fontSize: '1rem' }}
                    />
                  </Box>
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <LinearProgress 
                variant="determinate" 
                value={overallMelodyScore} 
                sx={{ height: 20, borderRadius: 10, bgcolor: 'rgba(255,255,255,0.3)' }}
              />
              <Typography variant="body2" sx={{ mt: 1 }}>
                Based on {performanceMetrics.length} key singing metrics
              </Typography>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {metadata && (
        <Card sx={{ mb: 3, bgcolor: 'secondary.light', color: 'white' }}>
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
              {metadata.num_references > 0 && (
                <Grid item xs={12} md={12}>
                  <Typography variant="caption">Compared with</Typography>
                  <Typography variant="body2">{metadata.num_references} reference track(s)</Typography>
                </Grid>
              )}
            </Grid>
          </CardContent>
        </Card>
      )}

      {all_comparisons && all_comparisons.length > 0 && (
        <Card sx={{ mb: 3, bgcolor: 'primary.main', color: 'white' }}>
          <CardContent>
            <Box display="flex" alignItems="center" gap={2} mb={2}>
              <EmojiEventsIcon sx={{ fontSize: 40 }} />
              <Box>
                <Typography variant="h6">Top Match: {top_match}</Typography>
                <Typography variant="h3" sx={{ mt: 1 }}>
                  {all_comparisons[0].similarity_percentage.toFixed(1)}%
                </Typography>
              </Box>
            </Box>
            <LinearProgress 
              variant="determinate" 
              value={all_comparisons[0].similarity_percentage} 
              sx={{ height: 10, borderRadius: 5, bgcolor: 'rgba(255,255,255,0.3)' }}
            />
            
            {all_comparisons.length > 1 && (
              <Box sx={{ mt: 3 }}>
                <Typography variant="h6" gutterBottom>Leaderboard - All Comparisons</Typography>
                <TableContainer component={Paper} sx={{ bgcolor: 'rgba(255,255,255,0.95)' }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell><strong>Rank</strong></TableCell>
                        <TableCell><strong>Reference Track</strong></TableCell>
                        <TableCell align="right"><strong>Similarity</strong></TableCell>
                        <TableCell align="right"><strong>Score</strong></TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {all_comparisons.map((comp, index) => (
                        <TableRow 
                          key={index}
                          sx={{ 
                            bgcolor: index === 0 ? 'success.light' : 'inherit',
                            '&:hover': { bgcolor: 'action.hover' }
                          }}
                        >
                          <TableCell>
                            {index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}`}
                          </TableCell>
                          <TableCell>{comp.reference_name}</TableCell>
                          <TableCell align="right">
                            <LinearProgress 
                              variant="determinate" 
                              value={comp.similarity_percentage} 
                              sx={{ height: 8, borderRadius: 4 }}
                              color={comp.similarity_percentage >= 80 ? 'success' : comp.similarity_percentage >= 60 ? 'primary' : 'warning'}
                            />
                          </TableCell>
                          <TableCell align="right">
                            <Chip 
                              label={`${comp.similarity_percentage.toFixed(1)}%`}
                              color={comp.similarity_percentage >= 80 ? 'success' : comp.similarity_percentage >= 60 ? 'primary' : 'warning'}
                              size="small"
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            )}
          </CardContent>
        </Card>
      )}

      {melody_comparison && melody_comparison.melody_similarity > 0 && !all_comparisons && (
        <Card sx={{ mb: 3, bgcolor: 'primary.main', color: 'white' }}>
          <CardContent>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box>
                <Typography variant="h6">Melody Similarity Score</Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>Compared with reference track</Typography>
                <Typography variant="h3" sx={{ mt: 1 }}>
                  {melody_comparison.similarity_percentage.toFixed(1)}%
                </Typography>
              </Box>
              <Box sx={{ fontSize: 60 }}>
                {melody_comparison.similarity_percentage >= 70 ? <CheckCircleIcon color="success" /> : <WarningIcon color="warning" />}
              </Box>
            </Box>
            <LinearProgress 
              variant="determinate" 
              value={melody_comparison.similarity_percentage} 
              sx={{ mt: 2, height: 10, borderRadius: 5, bgcolor: 'rgba(255,255,255,0.3)' }}
            />
          </CardContent>
        </Card>
      )}

      {(!melody_comparison || melody_comparison.melody_similarity === 0) && !all_comparisons && (
        <Card sx={{ mb: 3, bgcolor: 'info.light' }}>
          <CardContent>
            <Typography variant="body1">
              💡 Tip: Upload multiple reference tracks to compare and find the best match! The system will rank all comparisons and show you the top performer.
            </Typography>
          </CardContent>
        </Card>
      )}

      <Grid container spacing={3}>
        {/* Pitch Accuracy */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Pitch Accuracy</Typography>
              <Divider sx={{ mb: 2 }} />
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Mean Pitch</Typography>
                <Typography variant="h5">{pitch_accuracy.mean_pitch.toFixed(1)} Hz</Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Pitch Stability</Typography>
                <Typography variant="h5">{pitch_accuracy.pitch_stability.toFixed(1)} Hz</Typography>
                <Typography variant="caption">Lower values indicate more stable pitch</Typography>
              </Box>
              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" color="text.secondary">Voiced Percentage</Typography>
                <Typography variant="h5">{pitch_accuracy.voiced_percentage.toFixed(1)}%</Typography>
                {pitch_accuracy.voiced_percentage > 70 && (
                  <Chip label="Good Pitch Clarity" size="small" color="success" sx={{ mt: 1 }} />
                )}
              </Box>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={pitchData}>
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

        {/* Tone Quality */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Tone Quality</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Spectral Centroid</Typography>
                  <Typography variant="h6">{tone_quality.spectral_centroid_mean.toFixed(0)} Hz</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Rolloff</Typography>
                  <Typography variant="h6">{tone_quality.spectral_rolloff_mean.toFixed(0)} Hz</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Bandwidth</Typography>
                  <Typography variant="body1">{tone_quality.spectral_bandwidth_mean.toFixed(0)} Hz</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Timbre Consistency</Typography>
                  <Typography variant="body1">{(tone_quality.timbre_consistency * 100).toFixed(1)}%</Typography>
                </Grid>
              </Grid>
              <ResponsiveContainer width="100%" height={200} style={{ marginTop: 16 }}>
                <BarChart data={toneData}>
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

        {/* Vibrato Analysis */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Vibrato Analysis</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant="body2" color="text.secondary">Vibrato Detected:</Typography>
                    <Chip 
                      label={vibrato.has_vibrato ? "Yes" : "No"} 
                      size="small" 
                      color={vibrato.has_vibrato ? "success" : "default"}
                    />
                  </Box>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Vibrato Rate</Typography>
                  <Typography variant="h6">{vibrato.vibrato_rate.toFixed(2)} Hz</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Vibrato Extent</Typography>
                  <Typography variant="h6">{vibrato.vibrato_extent.toFixed(2)} Hz</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Dynamics */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Dynamics & Volume Control</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Dynamic Range</Typography>
                  <Typography variant="h6">{dynamics.dynamic_range_db.toFixed(1)} dB</Typography>
                  {dynamics.dynamic_range_db > 20 && (
                    <Chip label="Good Dynamic Range" size="small" color="success" sx={{ mt: 1 }} />
                  )}
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Volume Control</Typography>
                  <Typography variant="h6">{(dynamics.volume_control * 100).toFixed(1)}%</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">Volume Changes</Typography>
                  <Typography variant="body1">{dynamics.crescendo_decrescendo_count} significant changes</Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={dynamics.volume_control * 100} 
                    color={dynamics.volume_control > 0.7 ? "success" : dynamics.volume_control > 0.4 ? "primary" : "warning"}
                    sx={{ mt: 1, height: 8, borderRadius: 4 }}
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Harmonic Content */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Harmonic Content</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">Harmonic Percentage</Typography>
                  <Typography variant="h5" color="primary">{harmonic_content.harmonic_percentage.toFixed(1)}%</Typography>
                  <LinearProgress 
                    variant="determinate" 
                    value={harmonic_content.harmonic_percentage} 
                    color="success"
                    sx={{ mt: 1, height: 8, borderRadius: 4 }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">H/P Ratio</Typography>
                  <Typography variant="h6">{harmonic_content.harmonic_percussive_ratio.toFixed(2)}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Harmonic Strength</Typography>
                  <Typography variant="h6">{harmonic_content.harmonic_strength.toFixed(4)}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Note Transitions */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Note Transitions</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Total Transitions</Typography>
                  <Typography variant="h6">{note_transitions.num_transitions}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Smoothness</Typography>
                  <Typography variant="h6">{(note_transitions.transition_smoothness * 100).toFixed(1)}%</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">Avg Pitch Change</Typography>
                  <Typography variant="body1">{note_transitions.average_pitch_change.toFixed(2)} Hz</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Timbre Details */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Timbre Characteristics</Typography>
              <Divider sx={{ mb: 2 }} />
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Chroma Mean</Typography>
                  <Typography variant="h6">{timbre.chroma_mean.toFixed(4)}</Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">Timbre Richness</Typography>
                  <Typography variant="h6">{timbre.timbre_richness.toFixed(4)}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">Tonnetz Mean</Typography>
                  <Typography variant="body1">{timbre.tonnetz_mean.toFixed(4)}</Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Voiced vs Unvoiced Pie Chart */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom textAlign="center">Voiced vs Unvoiced</Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={voicedData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value.toFixed(1)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {voicedData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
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
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Performance vs Target */}
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>Performance vs Target Goals</Typography>
              <Divider sx={{ mb: 2 }} />
              <ResponsiveContainer width="100%" height={300}>
                <ComposedChart data={performanceMetrics}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-15} textAnchor="end" height={80} />
                  <YAxis domain={[0, 100]} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" fill="#66bb6a" name="Your Score" />
                  <Line type="monotone" dataKey="target" stroke="#ff9800" strokeWidth={2} name="Target" strokeDasharray="5 5" />
                </ComposedChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* AI Insights for Melody */}
        {ai_insights && (
          <Grid item xs={12}>
            <Card sx={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={2} mb={2}>
                  <Typography variant="h5">🎵 AI Singing Coach</Typography>
                  <Chip label={`${ai_insights.overall_assessment.confidence}% Confidence`} sx={{ bgcolor: 'rgba(255,255,255,0.3)', color: 'white' }} />
                </Box>
                
                <Grid container spacing={3}>
                  <Grid item xs={12} md={6}>
                    <Card sx={{ bgcolor: 'rgba(255,255,255,0.95)' }}>
                      <CardContent>
                        <Typography variant="h6" color="primary" gutterBottom>Singing Level</Typography>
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
                        <Typography variant="h6" color="primary" gutterBottom>Vocal Style</Typography>
                        {ai_insights.vocal_style.map((style, idx) => (
                          <Chip key={idx} label={style} color="primary" sx={{ m: 0.5 }} />
                        ))}
                      </CardContent>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Card sx={{ bgcolor: 'rgba(255,255,255,0.95)' }}>
                      <CardContent>
                        <Typography variant="h6" color="success.main" gutterBottom>✨ Your Strengths</Typography>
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
                        <Typography variant="h6" color="warning.main" gutterBottom>🎯 Growth Areas</Typography>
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
                        <Typography variant="h6">🎤 Vocal Training Plan</Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Singing Tips</Typography>
                            {ai_insights.personalized_tips.map((tip, idx) => (
                              <Typography key={idx} variant="body2" sx={{ mb: 1 }}>• {tip}</Typography>
                            ))}
                          </Grid>
                          <Grid item xs={12} md={6}>
                            <Typography variant="subtitle1" fontWeight="bold" gutterBottom>Vocal Exercises</Typography>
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

        {/* Singing Insights */}
        <Grid item xs={12}>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="h6">🎤 Singing Insights & Tips</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                {pitch_accuracy.pitch_stability > 50 && (
                  <Grid item xs={12} md={6}>
                    <Card variant="outlined" sx={{ bgcolor: 'warning.light' }}>
                      <CardContent>
                        <Typography variant="subtitle2" fontWeight="bold">Pitch Stability</Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Your pitch varies by {pitch_accuracy.pitch_stability.toFixed(1)} Hz. Practice sustained notes to improve stability.
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}
                {vibrato.has_vibrato && (
                  <Grid item xs={12} md={6}>
                    <Card variant="outlined" sx={{ bgcolor: 'success.light' }}>
                      <CardContent>
                        <Typography variant="subtitle2" fontWeight="bold">Vibrato Detected! 🎵</Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Great! You have natural vibrato at {vibrato.vibrato_rate.toFixed(1)} Hz with {vibrato.vibrato_extent.toFixed(1)} Hz extent.
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}
                {!vibrato.has_vibrato && pitch_accuracy.voiced_percentage > 70 && (
                  <Grid item xs={12} md={6}>
                    <Card variant="outlined" sx={{ bgcolor: 'info.light' }}>
                      <CardContent>
                        <Typography variant="subtitle2" fontWeight="bold">Vibrato Development</Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Consider developing vibrato technique for more expressive singing.
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}
                {dynamics.dynamic_range_db < 20 && (
                  <Grid item xs={12} md={6}>
                    <Card variant="outlined" sx={{ bgcolor: 'warning.light' }}>
                      <CardContent>
                        <Typography variant="subtitle2" fontWeight="bold">Dynamic Range</Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Try adding more volume variation (crescendos/decrescendos) for emotional impact.
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}
                {harmonic_content.harmonic_percentage > 80 && (
                  <Grid item xs={12} md={6}>
                    <Card variant="outlined" sx={{ bgcolor: 'success.light' }}>
                      <CardContent>
                        <Typography variant="subtitle2" fontWeight="bold">Excellent Tone! ✨</Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          Your voice has {harmonic_content.harmonic_percentage.toFixed(1)}% harmonic content - very clean and musical!
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}
                {note_transitions.num_transitions > 20 && (
                  <Grid item xs={12} md={6}>
                    <Card variant="outlined" sx={{ bgcolor: 'info.light' }}>
                      <CardContent>
                        <Typography variant="subtitle2" fontWeight="bold">Note Transitions</Typography>
                        <Typography variant="body2" sx={{ mt: 1 }}>
                          {note_transitions.num_transitions} transitions detected. Smoothness: {(note_transitions.transition_smoothness * 100).toFixed(1)}%
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                )}
              </Grid>
            </AccordionDetails>
          </Accordion>
        </Grid>
      </Grid>
    </Box>
  );
}

export default MelodyResults;
