# SpeechScore AI - Audio Analysis Platform

AI-powered audio analysis tool for voice and melody with comprehensive feedback on vocal performances.

## Features

- **AI-Powered Precision**: Advanced algorithms analyze pitch, tone, pacing, and vocal quality
- **Versatile Application**: Perfect for singers, speakers, voice coaches, and language learners
- **Downloadable Reports**: Export detailed analysis reports
- **Engaging Visuals**: Interactive charts and graphs
- **User-Friendly Interface**: Simple upload with instant results
- **Melody Comparison**: Compare singing with reference tracks

## Technology Stack

### Backend
- Flask (Python web framework)
- librosa (audio analysis)
- parselmouth (speech analysis via Praat)
- numpy (numerical computation)
- soundfile (audio file handling)

### Frontend
- React (UI framework)
- Material-UI (component library)
- axios (HTTP client)
- recharts (data visualization)

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
- Windows: `venv\Scripts\activate`
- Mac/Linux: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run the Flask server:
```bash
python app.py
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm start
```

Frontend will run on `http://localhost:3000`

## Audio Metrics Explained

### Voice Analysis (Comprehensive)

**Pacing & Fluency**
- **Words Per Minute (WPM)**: Estimated speaking rate in words per minute
- **Speech Rate**: Syllables per second during speech
- **Articulation Rate**: Syllables per second excluding pauses
- **Tempo (BPM)**: Underlying rhythmic pace
- **Pause Analysis**: Count, duration, and percentage of pauses
- **Estimated Words/Syllables**: Approximate word and syllable count

**Pitch Characteristics**
- **Mean/Min/Max Pitch**: Fundamental frequency statistics
- **Pitch Variation**: Standard deviation indicating expressiveness
- **Monotonic Indicator**: Flags flat, unexpressive speech

**Vocal Quality (Jitter & Shimmer)**
- **Jitter Local/RAP/PPQ5**: Pitch period variations (lower = more stable)
- **Shimmer Local/APQ3/APQ5**: Amplitude variations (lower = smoother)
- **HNR (Harmonics-to-Noise Ratio)**: Voice clarity (higher = clearer)

**Formant Frequencies**
- **F1, F2, F3**: Resonant frequencies that define vowel quality
- **Formant Variation**: Consistency of vowel production

**Spectral Features**
- **Spectral Centroid**: Brightness of sound
- **Spectral Rolloff**: Frequency distribution
- **Spectral Bandwidth**: Frequency range
- **Spectral Flatness**: Noisiness measure
- **Zero Crossing Rate**: Signal complexity

**Energy & Dynamics**
- **RMS Energy**: Average loudness
- **Dynamic Range**: Volume variation range
- **Energy Variation**: Loudness consistency

**Rhythm**
- **Rhythm Strength**: Rhythmic pattern intensity
- **Rhythm Variability**: Consistency of rhythm

### Melody Analysis (Comprehensive)

**Pitch Accuracy**
- **Mean Pitch**: Average fundamental frequency
- **Pitch Stability**: Consistency of pitch (lower = more stable)
- **Voiced Percentage**: Clarity of pitch production

**Tone Quality**
- **Spectral Centroid**: Tone brightness
- **Spectral Rolloff**: Frequency distribution
- **Spectral Bandwidth**: Tonal range
- **Spectral Contrast**: Harmonic vs noise balance
- **Timbre Consistency**: Tone color stability

**Vibrato Analysis**
- **Vibrato Rate**: Frequency of pitch oscillation (4-8 Hz typical)
- **Vibrato Extent**: Depth of pitch variation
- **Vibrato Detection**: Presence of vibrato

**Dynamics & Volume Control**
- **Dynamic Range**: Volume variation in dB
- **Volume Control**: Consistency of volume
- **Crescendo/Decrescendo**: Significant volume changes

**Timbre Characteristics**
- **MFCC Features**: Timbral fingerprint
- **Chroma Features**: Pitch class distribution
- **Tonnetz**: Tonal centroid features
- **Timbre Richness**: Complexity of tone color

**Harmonic Content**
- **Harmonic Percentage**: Proportion of harmonic vs percussive
- **H/P Ratio**: Harmonic-to-percussive ratio
- **Harmonic Strength**: Intensity of harmonic content

**Note Transitions**
- **Transition Count**: Number of note changes
- **Transition Smoothness**: Quality of note changes
- **Average Pitch Change**: Typical interval size

**Melody Comparison** (with reference track)
- **Melody Similarity**: Chromagram-based similarity score (0-100%)
- **Pitch Class Matching**: How well melodies align

## Usage

1. Choose analysis type (Voice or Melody)
2. Upload audio file (MP3, WAV, M4A, FLAC, OGG)
3. For melody analysis, optionally upload reference track
4. Click analyze and view results
5. Download detailed report

## Project Structure

```
speechscore-ai/
├── backend/
│   ├── app.py                 # Flask API server
│   ├── voice_analyzer.py      # Voice analysis logic
│   ├── melody_analyzer.py     # Melody analysis logic
│   ├── requirements.txt       # Python dependencies
│   └── uploads/              # Temporary file storage
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/       # React components
│   │   ├── pages/           # Page components
│   │   ├── App.js           # Main app component
│   │   └── index.js         # Entry point
│   └── package.json         # Node dependencies
└── README.md
```

## API Endpoints

- `GET /api/health` - Health check
- `POST /api/analyze/voice` - Analyze voice/speech audio
- `POST /api/analyze/melody` - Analyze melody/singing audio
- `POST /api/download-report` - Generate downloadable report

## License

MIT License
