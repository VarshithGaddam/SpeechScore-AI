# SpeechScore AI - Complete Project Documentation

## 📋 Table of Contents
1. [Project Overview](#project-overview)
2. [Architecture](#architecture)
3. [Technology Stack](#technology-stack)
4. [Features](#features)
5. [Audio Metrics Explained](#audio-metrics-explained)
6. [AI System](#ai-system)
7. [Setup Instructions](#setup-instructions)
8. [API Documentation](#api-documentation)
9. [User Guide](#user-guide)
10. [Project Structure](#project-structure)

---

## 🎯 Project Overview

**SpeechScore AI** is a comprehensive audio analysis platform that provides AI-powered feedback on voice and melody performance. It's designed for singers, speakers, voice coaches, language learners, and anyone looking to improve their vocal skills.

### Key Capabilities
- **Voice Analysis**: Analyzes speech patterns, pacing, pitch, volume, and vocal quality
- **Melody Analysis**: Evaluates singing pitch accuracy, tone quality, vibrato, and dynamics
- **Multi-File Comparison**: Upload multiple recordings to compare and rank performers
- **AI Insights**: Intelligent feedback with personalized tips and practice exercises
- **Visual Analytics**: Interactive charts, graphs, and performance metrics
- **Downloadable Reports**: Export detailed analysis for future reference

---

## 🏗️ Architecture

### Client-Server Model
```
┌─────────────────┐         HTTP/REST API        ┌─────────────────┐
│                 │ ◄─────────────────────────► │                 │
│  React Frontend │    JSON Data Exchange       │  Flask Backend  │
│   (Port 3000)   │                              │   (Port 5000)   │
│                 │                              │                 │
└─────────────────┘                              └─────────────────┘
        │                                                 │
        │                                                 │
        ▼                                                 ▼
┌─────────────────┐                              ┌─────────────────┐
│   Material-UI   │                              │    librosa      │
│   Components    │                              │   parselmouth   │
│   Recharts      │                              │   AI Insights   │
└─────────────────┘                              └─────────────────┘
```

### Data Flow
1. User uploads audio file(s) via React frontend
2. Frontend sends files to Flask backend via FormData
3. Backend processes audio using librosa and parselmouth
4. AI system analyzes metrics and generates insights
5. Results returned as JSON to frontend
6. Frontend displays interactive visualizations and insights

---

## 💻 Technology Stack

### Backend (Python)

| Technology | Version | Purpose |
|------------|---------|---------|
| Flask | 3.0.0 | Web framework for API server |
| Flask-CORS | 4.0.0 | Cross-origin resource sharing |
| librosa | 0.10.1 | Audio analysis and feature extraction |
| parselmouth | 0.4.3 | Speech analysis (Praat wrapper) |
| numpy | 1.26.4 | Numerical computations |
| scipy | 1.11.4 | Scientific computing |
| soundfile | 0.12.1 | Audio file I/O |

### Frontend (JavaScript/React)
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI framework |
| Material-UI | 5.14.19 | Component library |
| Recharts | 2.10.3 | Data visualization |
| Axios | 1.6.2 | HTTP client |
| React Router | 6.20.1 | Navigation |

---

## ✨ Features

### 1. Voice Analysis
**Comprehensive Speech Metrics:**
- **Pacing & Fluency**
  - Words Per Minute (WPM)
  - Speech Rate (syllables/second)
  - Articulation Rate
  - Pause Analysis (count, duration, percentage)
  - Estimated words and syllables

- **Pitch Characteristics**
  - Mean, min, max pitch (Hz)
  - Pitch variation (standard deviation)
  - Monotonic speech detection

- **Vocal Quality**
  - Jitter (Local, RAP, PPQ5) - pitch stability
  - Shimmer (Local, APQ3, APQ5) - amplitude stability
  - HNR (Harmonics-to-Noise Ratio) - voice clarity

- **Formant Frequencies**
  - F1, F2, F3 (vowel quality indicators)
  - Formant variation statistics

- **Spectral Features**
  - Spectral Centroid (brightness)
  - Spectral Rolloff (frequency distribution)
  - Spectral Bandwidth
  - Spectral Flatness (noisiness)
  - Zero Crossing Rate

- **Energy & Dynamics**
  - RMS Energy
  - Dynamic Range
  - Energy Variation

- **Rhythm Analysis**
  - Rhythm Strength
  - Rhythm Variability

### 2. Melody Analysis
**Comprehensive Singing Metrics:**
- **Pitch Accuracy**
  - Mean Pitch (Hz)
  - Pitch Stability
  - Voiced Percentage

- **Tone Quality**
  - Spectral Centroid
  - Spectral Rolloff
  - Spectral Bandwidth
  - Timbre Consistency

- **Vibrato Analysis**
  - Vibrato Detection
  - Vibrato Rate (Hz)
  - Vibrato Extent

- **Dynamics & Volume Control**
  - Dynamic Range (dB)
  - Volume Control Score
  - Crescendo/Decrescendo Count

- **Timbre Characteristics**
  - MFCC Features
  - Chroma Features
  - Tonnetz (tonal centroid)
  - Timbre Richness

- **Harmonic Content**
  - Harmonic Percentage
  - Harmonic-to-Percussive Ratio
  - Harmonic Strength

- **Note Transitions**
  - Transition Count
  - Transition Smoothness
  - Average Pitch Change

- **Melody Comparison**
  - Chromagram-based similarity (0-100%)
  - Reference track comparison

### 3. Multi-File Comparison
**Competitive Analysis:**
- Upload multiple recordings (voice or melody)
- Automatic ranking by AI score
- Leaderboard with medals (🥇🥈🥉)
- Line graph comparisons across all metrics
- Individual detailed analysis for each file
- Clickable navigation between recordings

### 4. AI-Powered Insights
**Intelligent Feedback System:**
- Overall performance assessment with confidence score
- Strengths identification
- Areas for improvement with priority levels
- Personalized tips based on metrics
- Custom practice exercises
- Progress prediction timeline
- Vocal style identification (for melody)

### 5. Visualizations
**Interactive Charts:**
- Bar Charts (metrics comparison)
- Line Charts (multi-file comparison)
- Area Charts (spectral analysis)
- Radar Charts (overall performance)
- Pie Charts (voiced vs unvoiced)
- Composed Charts (performance vs targets)
- Progress Bars (quality indicators)

---

## 📊 Audio Metrics Explained

### Voice Analysis Metrics

#### Words Per Minute (WPM)
- **What it measures**: Speaking rate
- **Optimal range**: 120-160 WPM
- **Interpretation**:
  - < 120 WPM: Slow pace (may lose engagement)
  - 120-160 WPM: Optimal (clear and engaging)
  - > 180 WPM: Fast pace (may reduce clarity)

#### Jitter
- **What it measures**: Cycle-to-cycle pitch period variation
- **Unit**: Percentage
- **Interpretation**:
  - < 1%: Excellent stability
  - 1-2%: Good stability
  - > 5%: Poor stability (hoarse voice)
- **Types**:
  - Local: Short-term variation
  - RAP: Relative Average Perturbation
  - PPQ5: 5-point Period Perturbation Quotient

#### Shimmer
- **What it measures**: Cycle-to-cycle amplitude variation
- **Unit**: Percentage
- **Interpretation**:
  - < 5%: Excellent
  - 5-8%: Good
  - > 15%: Poor (rough voice)
- **Types**:
  - Local: Short-term variation
  - APQ3: 3-point Amplitude Perturbation Quotient
  - APQ5: 5-point Amplitude Perturbation Quotient

#### HNR (Harmonics-to-Noise Ratio)
- **What it measures**: Voice clarity
- **Unit**: Decibels (dB)
- **Interpretation**:
  - > 15 dB: Excellent clarity
  - 10-15 dB: Good clarity
  - < 10 dB: Needs improvement

#### Formants (F1, F2, F3)
- **What they measure**: Resonant frequencies defining vowel quality
- **F1**: Tongue height (low F1 = high tongue)
- **F2**: Tongue position (high F2 = front tongue)
- **F3**: Lip rounding and tongue shape

#### Spectral Centroid
- **What it measures**: "Center of mass" of spectrum
- **Interpretation**: Higher values = brighter sound

### Melody Analysis Metrics

#### Pitch Stability
- **What it measures**: Consistency of pitch
- **Unit**: Hz (standard deviation)
- **Interpretation**:
  - < 30 Hz: Excellent control
  - 30-50 Hz: Good control
  - > 60 Hz: Needs practice

#### Voiced Percentage
- **What it measures**: Clarity of pitch production
- **Interpretation**:
  - > 80%: Excellent
  - 60-80%: Good
  - < 60%: Needs work

#### Vibrato
- **Rate**: 4-8 Hz is typical
- **Extent**: Depth of pitch variation
- **Detection**: Automatic identification

#### Dynamic Range
- **What it measures**: Volume variation
- **Unit**: Decibels (dB)
- **Interpretation**:
  - > 30 dB: Excellent expression
  - 20-30 dB: Good range
  - < 15 dB: Limited dynamics

#### Harmonic Content
- **What it measures**: Purity of tone
- **Interpretation**:
  - > 80%: Very clean tone
  - 70-80%: Good tone
  - < 70%: Needs refinement

---

## 🤖 AI System

### Architecture
The AI system uses rule-based analysis with intelligent benchmarking:

```python
class AIInsightsGenerator:
    - Voice Benchmarks (WPM, HNR, Jitter, Shimmer)
    - Melody Benchmarks (Pitch Stability, Harmonic Content)
    - Pattern Recognition
    - Personalized Recommendations
```

### AI Components

#### 1. Overall Assessment
- Analyzes multiple metrics
- Calculates composite score (0-100)
- Assigns performance level
- Provides confidence score

#### 2. Strengths Identification
- Detects exceptional metrics
- Highlights positive patterns
- Celebrates achievements

#### 3. Improvement Areas
- Identifies weak metrics
- Prioritizes issues (high/medium/low)
- Sets specific targets

#### 4. Personalized Tips
- Context-aware recommendations
- Based on specific metrics
- Actionable advice

#### 5. Practice Exercises
- Customized routines
- Duration and frequency
- Progressive difficulty

#### 6. Progress Prediction
- Timeline estimation (1-6 months)
- Goal setting
- Confidence level

### AI Decision Logic

**Voice Assessment:**
```
Score = (Pacing Score × 30%) + 
        (Voice Quality × 35%) + 
        (Stability × 35%)

Level:
- 80-100: Excellent
- 60-79: Good
- 40-59: Fair
- 0-39: Needs Practice
```

**Melody Assessment:**
```
Score = (Pitch Control × 35%) + 
        (Tone Quality × 25%) + 
        (Harmonic Content × 25%) + 
        (Vibrato Bonus × 15%)

Level:
- 85-100: Professional
- 70-84: Advanced
- 50-69: Intermediate
- 0-49: Beginner
```

---

## 🚀 Setup Instructions

### Prerequisites
- Python 3.8 or higher
- Node.js 14 or higher
- npm or yarn

### Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create virtual environment:**
```bash
python -m venv venv
```

3. **Activate virtual environment:**
- Windows: `venv\Scripts\activate`
- Mac/Linux: `source venv/bin/activate`

4. **Install dependencies:**
```bash
pip install --upgrade pip setuptools
pip install -r requirements.txt
```

5. **Run Flask server:**
```bash
python app.py
```

Server runs on `http://localhost:5000`

### Frontend Setup

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm start
```

Application opens at `http://localhost:3000`

### Troubleshooting

**Issue: librosa installation fails**
- Solution: Install system dependencies first
- Windows: Install Microsoft C++ Build Tools
- Mac: `brew install portaudio`
- Linux: `sudo apt-get install portaudio19-dev`

**Issue: CORS errors**
- Solution: Ensure Flask-CORS is installed
- Check backend is running on port 5000

**Issue: File upload fails**
- Solution: Check file size < 50MB
- Verify file format (MP3, WAV, M4A, FLAC, OGG)

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Health Check
```http
GET /api/health
```

**Response:**
```json
{
  "status": "healthy",
  "message": "Audio Analysis API is running"
}
```

#### 2. Voice Analysis
```http
POST /api/analyze/voice
Content-Type: multipart/form-data
```

**Request Body:**
- `audios`: File[] (one or multiple audio files)

**Response (Single File):**
```json
{
  "pacing": {
    "words_per_minute": 150.5,
    "speech_rate": 4.2,
    "articulation_rate": 4.5,
    "tempo_bpm": 120.3,
    "total_pauses": 5,
    "pause_percentage": 15.2
  },
  "pitch": {
    "mean": 220.5,
    "std": 45.2,
    "min": 180.0,
    "max": 300.0,
    "monotonic": false
  },
  "vocal_quality": {
    "jitter_local": 0.015,
    "shimmer_local": 0.045,
    "hnr": 12.5
  },
  "ai_insights": {
    "overall_assessment": {
      "score": 75,
      "level": "Good",
      "summary": "...",
      "confidence": 85
    },
    "strengths": [...],
    "areas_for_improvement": [...],
    "personalized_tips": [...],
    "practice_exercises": [...]
  },
  "metadata": {
    "filename": "recording.mp3",
    "duration": 30.5,
    "sample_rate": 44100
  }
}
```

**Response (Multiple Files):**
```json
{
  "is_multiple": true,
  "top_performer": "speaker1.mp3",
  "leaderboard": [
    {"filename": "speaker1.mp3", "overall_score": 85},
    {"filename": "speaker2.mp3", "overall_score": 72}
  ],
  "all_analyses": [
    {
      "filename": "speaker1.mp3",
      "overall_score": 85,
      "analysis": { /* full analysis */ }
    }
  ]
}
```

#### 3. Melody Analysis
```http
POST /api/analyze/melody
Content-Type: multipart/form-data
```

**Request Body:**
- `audio`: File (singing recording)
- `references`: File[] (optional reference tracks)

**Response:**
```json
{
  "pitch_accuracy": {
    "mean_pitch": 440.0,
    "pitch_stability": 35.2,
    "voiced_percentage": 85.5
  },
  "tone_quality": {
    "spectral_centroid_mean": 2500.0,
    "timbre_consistency": 0.85
  },
  "vibrato": {
    "has_vibrato": true,
    "vibrato_rate": 5.5,
    "vibrato_extent": 25.0
  },
  "melody_comparison": {
    "melody_similarity": 0.85,
    "similarity_percentage": 85.0
  },
  "all_comparisons": [
    {
      "reference_name": "original.mp3",
      "similarity_percentage": 85.0
    }
  ],
  "ai_insights": { /* AI feedback */ }
}
```

#### 4. Download Report
```http
POST /api/download-report
Content-Type: application/json
```

**Request Body:**
```json
{
  /* Full analysis results */
}
```

**Response:**
- File download (text/plain)
- Formatted analysis report

---

## 📖 User Guide

### Voice Analysis Workflow

1. **Navigate to Voice Analysis**
   - Click "Start Voice Analysis" on homepage

2. **Upload Audio**
   - Click "Add Voice Recording"
   - Select one or multiple MP3/WAV files
   - Files appear in list with delete option

3. **Analyze**
   - Click "Analyze Voice" button
   - Wait for processing (5-15 seconds per file)

4. **View Results**
   - **Single File**: See comprehensive metrics
   - **Multiple Files**: 
     - View leaderboard at top
     - Scroll to see comparison line graphs
     - Click chips to view individual analysis

5. **Download Report**
   - Click "Download Report" button
   - Save text file with all metrics

### Melody Analysis Workflow

1. **Navigate to Melody Analysis**
   - Click "Start Melody Analysis" on homepage

2. **Upload Singing**
   - Click "Upload Your Singing"
   - Select audio file

3. **Add References (Optional)**
   - Check "Compare with reference tracks"
   - Upload one or multiple reference songs
   - System finds best match

4. **Analyze**
   - Click "Analyze Melody"
   - Processing takes 10-20 seconds

5. **View Results**
   - See top match if multiple references
   - View leaderboard and comparison
   - Check AI singing coach feedback
   - Review individual metrics

### Understanding Results

#### Performance Scores
- **80-100**: Excellent (🌟)
- **65-79**: Good (👍)
- **50-64**: Fair (💪)
- **0-49**: Needs Practice (📚)

#### Color Coding
- 🟢 Green: Excellent/Good
- 🟡 Yellow: Fair/Warning
- 🔴 Red: Needs Improvement

#### Priority Levels
- 🔴 **High**: Address immediately
- 🟡 **Medium**: Work on regularly
- 🟢 **Low**: Optional enhancement

---

## 📁 Project Structure

```
speechscore-ai/
├── backend/
│   ├── app.py                    # Flask API server
│   ├── voice_analyzer.py         # Voice analysis engine
│   ├── melody_analyzer.py        # Melody analysis engine
│   ├── ai_insights.py            # AI insights generator
│   ├── requirements.txt          # Python dependencies
│   └── uploads/                  # Temporary file storage
│
├── frontend/
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── FileUpload.js    # File upload component
│   │   │   ├── VoiceResults.js  # Voice analysis display
│   │   │   └── MelodyResults.js # Melody analysis display
│   │   ├── pages/
│   │   │   ├── HomePage.js      # Landing page
│   │   │   ├── VoiceAnalysisPage.js
│   │   │   └── MelodyAnalysisPage.js
│   │   ├── App.js               # Main app component
│   │   └── index.js             # Entry point
│   └── package.json             # Node dependencies
│
├── README.md                     # Quick start guide
├── PROJECT_DOCUMENTATION.md      # This file
└── .gitignore                   # Git ignore rules
```

### Key Files Explained

#### Backend Files

**app.py**
- Flask application setup
- API endpoint definitions
- File upload handling
- Response formatting

**voice_analyzer.py**
- VoiceAnalyzer class
- Pacing analysis
- Pitch extraction
- Vocal quality metrics
- Spectral analysis
- Formant detection

**melody_analyzer.py**
- MelodyAnalyzer class
- Pitch accuracy
- Tone quality
- Vibrato detection
- Dynamics analysis
- Melody comparison

**ai_insights.py**
- AIInsightsGenerator class
- Benchmark definitions
- Assessment logic
- Recommendation engine
- Exercise suggestions

#### Frontend Files

**VoiceResults.js**
- Single file display
- MultipleVoiceResults component
- Comparison line graphs
- Individual analysis tabs

**MelodyResults.js**
- Melody metrics display
- Reference comparison
- Leaderboard
- AI singing coach

**FileUpload.js**
- Reusable upload component
- File validation
- Drag-and-drop support

---

## 🎨 UI/UX Design

### Color Scheme
- **Primary**: Light Green (#66bb6a)
- **Secondary**: Teal (#26a69a)
- **Background**: Very Light Green (#f1f8f4)
- **AI Voice**: Purple Gradient (#667eea → #764ba2)
- **AI Melody**: Pink Gradient (#f093fb → #f5576c)

### Design Principles
1. **Clarity**: Clear labels and explanations
2. **Hierarchy**: Important info prominent
3. **Feedback**: Visual indicators for all actions
4. **Consistency**: Uniform styling throughout
5. **Accessibility**: High contrast, readable fonts

### Responsive Design
- Mobile: Single column layout
- Tablet: 2-column grid
- Desktop: 3-column grid
- Charts: Responsive containers

---

## 🔬 Technical Details

### Audio Processing Pipeline

1. **File Upload**
   - Validate format and size
   - Save to temporary storage
   - Generate unique filename

2. **Audio Loading**
   - librosa.load() with native sample rate
   - Convert to mono if stereo
   - Normalize amplitude

3. **Feature Extraction**
   - Pitch: librosa.pyin()
   - Spectral: librosa.feature.*
   - Vocal: parselmouth (Praat)
   - Rhythm: librosa.onset.*

4. **Analysis**
   - Calculate statistics
   - Compare to benchmarks
   - Generate insights

5. **Response**
   - Format as JSON
   - Include metadata
   - Return to frontend

### Performance Optimization

**Backend:**
- Async file processing
- Efficient numpy operations
- Cached computations
- Temporary file cleanup

**Frontend:**
- Code splitting
- Lazy loading
- Memoized components
- Optimized re-renders

### Security Considerations

1. **File Upload**
   - Size limit: 50MB
   - Format validation
   - Secure filename generation
   - Temporary storage only

2. **CORS**
   - Configured for localhost
   - Production: Restrict origins

3. **Input Validation**
   - File type checking
   - Error handling
   - Sanitized filenames

---

## 🧪 Testing

### Manual Testing Checklist

**Voice Analysis:**
- [ ] Upload single file
- [ ] Upload multiple files
- [ ] View leaderboard
- [ ] Switch between speakers
- [ ] Check all metrics display
- [ ] Verify AI insights
- [ ] Download report

**Melody Analysis:**
- [ ] Upload singing
- [ ] Add single reference
- [ ] Add multiple references
- [ ] View similarity scores
- [ ] Check leaderboard
- [ ] Verify vibrato detection
- [ ] Test AI singing coach

**Edge Cases:**
- [ ] Very short audio (< 1 second)
- [ ] Very long audio (> 5 minutes)
- [ ] Silent audio
- [ ] Noisy audio
- [ ] Different sample rates
- [ ] Various file formats

---

## 🚀 Deployment

### Production Checklist

**Backend:**
1. Set `debug=False` in Flask
2. Use production WSGI server (gunicorn)
3. Configure environment variables
4. Set up proper CORS origins
5. Implement rate limiting
6. Add logging
7. Set up monitoring

**Frontend:**
1. Build production bundle: `npm run build`
2. Configure API endpoint
3. Optimize images
4. Enable compression
5. Set up CDN
6. Configure caching

**Infrastructure:**
- Backend: Deploy to Heroku/AWS/DigitalOcean
- Frontend: Deploy to Netlify/Vercel
- Database: Not required (stateless)
- Storage: Temporary only

---

## 📈 Future Enhancements

### Planned Features
1. **User Accounts**
   - Save analysis history
   - Track progress over time
   - Compare with past recordings

2. **Advanced AI**
   - Machine learning models
   - Emotion detection
   - Accent analysis

3. **Real-time Analysis**
   - Live recording
   - Instant feedback
   - Practice mode

4. **Social Features**
   - Share results
   - Leaderboards
   - Challenges

5. **Mobile App**
   - iOS/Android apps
   - Offline analysis
   - Push notifications

---

## 🤝 Contributing

### Development Workflow
1. Fork repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

### Code Style
- Python: PEP 8
- JavaScript: ESLint
- Comments: Clear and concise
- Naming: Descriptive

---

## 📄 License

MIT License - See LICENSE file for details

---

## 👥 Credits

### Libraries Used
- librosa: Audio analysis
- parselmouth: Speech analysis
- React: UI framework
- Material-UI: Components
- Recharts: Visualizations

### Inspiration
- Praat: Speech analysis software
- VoceVista: Voice visualization
- Singing Success: Vocal training

---

## 📞 Support

### Getting Help
- Check documentation
- Review code comments
- Test with sample files
- Check browser console

### Common Issues
1. **No audio detected**: Check file format
2. **Analysis fails**: Verify file isn't corrupted
3. **Slow processing**: Large files take longer
4. **Charts not showing**: Check browser compatibility

---

## 🎓 Educational Use

This project demonstrates:
- Full-stack development
- Audio signal processing
- Machine learning concepts
- Data visualization
- API design
- React best practices
- Python scientific computing

Perfect for:
- Computer Science students
- Audio engineering courses
- Web development bootcamps
- AI/ML learning
- Portfolio projects

---

**Version**: 1.0.0
**Status**: Production Ready ✅
