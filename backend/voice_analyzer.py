import librosa
import numpy as np
import parselmouth
from parselmouth.praat import call

class VoiceAnalyzer:
    def __init__(self, audio_path):
        self.audio_path = audio_path
        self.y, self.sr = librosa.load(audio_path, sr=None)
        self.duration = librosa.get_duration(y=self.y, sr=self.sr)
        
    def analyze(self):
        """Perform comprehensive voice analysis"""
        results = {
            'pacing': self._analyze_pacing(),
            'pitch': self._analyze_pitch(),
            'volume': self._analyze_volume(),
            'vocal_quality': self._analyze_vocal_quality(),
            'spectral_features': self._analyze_spectral_features(),
            'energy_features': self._analyze_energy_features(),
            'formants': self._analyze_formants(),
            'rhythm': self._analyze_rhythm()
        }
        return results
    
    def _analyze_pacing(self):
        """Analyze speech rate, tempo, pauses, and words per minute"""
        # Estimate tempo using the new API
        onset_env = librosa.onset.onset_strength(y=self.y, sr=self.sr)
        try:
            tempo = librosa.feature.rhythm.tempo(onset_envelope=onset_env, sr=self.sr)[0]
        except:
            # Fallback for older librosa versions
            tempo = librosa.beat.tempo(onset_envelope=onset_env, sr=self.sr)[0]
        
        # Detect pauses (silence detection)
        intervals = librosa.effects.split(self.y, top_db=30)
        pauses = []
        
        for i in range(len(intervals) - 1):
            pause_start = intervals[i][1] / self.sr
            pause_end = intervals[i + 1][0] / self.sr
            pause_duration = pause_end - pause_start
            if pause_duration > 0.1:  # Only count pauses > 100ms
                pauses.append(pause_duration)
        
        # Calculate speech time
        speech_time = self.duration - sum(pauses) if pauses else self.duration
        
        # Calculate speech rate (approximate syllables per second)
        # Using onset detection as proxy for syllables
        onsets = librosa.onset.onset_detect(y=self.y, sr=self.sr, units='time')
        speech_rate = len(onsets) / speech_time if speech_time > 0 else 0
        
        # Estimate words per minute (WPM)
        # Average English word has ~1.5 syllables
        estimated_words = len(onsets) / 1.5
        words_per_minute = (estimated_words / self.duration) * 60 if self.duration > 0 else 0
        
        # Articulation rate (syllables per second of actual speech, excluding pauses)
        articulation_rate = len(onsets) / speech_time if speech_time > 0 else 0
        
        # Pause statistics
        pause_percentage = (sum(pauses) / self.duration * 100) if self.duration > 0 and pauses else 0
        
        return {
            'tempo_bpm': float(tempo),
            'speech_rate': float(speech_rate),
            'words_per_minute': float(words_per_minute),
            'articulation_rate': float(articulation_rate),
            'total_pauses': len(pauses),
            'average_pause_duration': float(np.mean(pauses)) if pauses else 0.0,
            'max_pause_duration': float(np.max(pauses)) if pauses else 0.0,
            'min_pause_duration': float(np.min(pauses)) if pauses else 0.0,
            'pause_percentage': float(pause_percentage),
            'total_speech_time': float(speech_time),
            'estimated_syllables': len(onsets),
            'estimated_words': int(estimated_words)
        }
    
    def _analyze_pitch(self):
        """Analyze pitch characteristics"""
        try:
            # Extract pitch using librosa with adjusted parameters
            pitches, magnitudes = librosa.piptrack(
                y=self.y, 
                sr=self.sr,
                fmin=50,  # Minimum frequency
                fmax=min(2000, self.sr // 2 - 100)  # Adjust max frequency based on sample rate
            )
            
            # Get pitch values where magnitude is high
            pitch_values = []
            for t in range(pitches.shape[1]):
                index = magnitudes[:, t].argmax()
                pitch = pitches[index, t]
                if pitch > 0:
                    pitch_values.append(pitch)
            
            if not pitch_values:
                return {
                    'mean': 0.0,
                    'std': 0.0,
                    'min': 0.0,
                    'max': 0.0,
                    'monotonic': True
                }
            
            pitch_array = np.array(pitch_values)
            pitch_std = float(np.std(pitch_array))
            pitch_mean = float(np.mean(pitch_array))
            
            # Monotonic speech indicator (low variation)
            monotonic = pitch_std < (pitch_mean * 0.1)
            
            return {
                'mean': pitch_mean,
                'std': pitch_std,
                'min': float(np.min(pitch_array)),
                'max': float(np.max(pitch_array)),
                'monotonic': monotonic
            }
        except Exception as e:
            return {
                'mean': 0.0,
                'std': 0.0,
                'min': 0.0,
                'max': 0.0,
                'monotonic': True,
                'error': str(e)
            }
    
    def _analyze_volume(self):
        """Analyze volume/loudness characteristics"""
        # Calculate RMS energy
        rms = librosa.feature.rms(y=self.y)[0]
        
        return {
            'mean': float(np.mean(rms)),
            'std': float(np.std(rms)),
            'min': float(np.min(rms)),
            'max': float(np.max(rms))
        }
    
    def _analyze_vocal_quality(self):
        """Analyze jitter, shimmer, and harmonics using Parselmouth"""
        try:
            sound = parselmouth.Sound(self.audio_path)
            
            # Extract pitch object
            pitch = call(sound, "To Pitch", 0.0, 75, 600)
            
            # Create point process for jitter/shimmer
            point_process = call(sound, "To PointProcess (periodic, cc)", 75, 600)
            
            # Calculate jitter variations
            jitter_local = call(point_process, "Get jitter (local)", 0, 0, 0.0001, 0.02, 1.3)
            jitter_rap = call(point_process, "Get jitter (rap)", 0, 0, 0.0001, 0.02, 1.3)
            jitter_ppq5 = call(point_process, "Get jitter (ppq5)", 0, 0, 0.0001, 0.02, 1.3)
            
            # Calculate shimmer variations
            shimmer_local = call([sound, point_process], "Get shimmer (local)", 0, 0, 0.0001, 0.02, 1.3, 1.6)
            shimmer_apq3 = call([sound, point_process], "Get shimmer (apq3)", 0, 0, 0.0001, 0.02, 1.3, 1.6)
            shimmer_apq5 = call([sound, point_process], "Get shimmer (apq5)", 0, 0, 0.0001, 0.02, 1.3, 1.6)
            
            # Harmonics-to-Noise Ratio
            harmonicity = call(sound, "To Harmonicity (cc)", 0.01, 75, 0.1, 1.0)
            hnr = call(harmonicity, "Get mean", 0, 0)
            
            return {
                'jitter_local': float(jitter_local),
                'jitter_rap': float(jitter_rap),
                'jitter_ppq5': float(jitter_ppq5),
                'shimmer_local': float(shimmer_local),
                'shimmer_apq3': float(shimmer_apq3),
                'shimmer_apq5': float(shimmer_apq5),
                'hnr': float(hnr)
            }
        except Exception as e:
            return {
                'jitter_local': 0.0,
                'jitter_rap': 0.0,
                'jitter_ppq5': 0.0,
                'shimmer_local': 0.0,
                'shimmer_apq3': 0.0,
                'shimmer_apq5': 0.0,
                'hnr': 0.0,
                'error': str(e)
            }
    
    def _analyze_spectral_features(self):
        """Analyze spectral characteristics"""
        try:
            # Spectral centroid (brightness)
            spectral_centroids = librosa.feature.spectral_centroid(y=self.y, sr=self.sr)[0]
            
            # Spectral rolloff (frequency below which 85% of energy is contained)
            spectral_rolloff = librosa.feature.spectral_rolloff(y=self.y, sr=self.sr)[0]
            
            # Spectral bandwidth
            spectral_bandwidth = librosa.feature.spectral_bandwidth(y=self.y, sr=self.sr)[0]
            
            # Spectral contrast - adjust for sample rate
            try:
                spectral_contrast = librosa.feature.spectral_contrast(y=self.y, sr=self.sr)
            except:
                # Fallback if spectral contrast fails
                spectral_contrast = np.zeros((7, 10))
            
            # Spectral flatness (measure of noisiness)
            spectral_flatness = librosa.feature.spectral_flatness(y=self.y)[0]
            
            # Zero crossing rate
            zcr = librosa.feature.zero_crossing_rate(self.y)[0]
            
            return {
                'spectral_centroid_mean': float(np.mean(spectral_centroids)),
                'spectral_centroid_std': float(np.std(spectral_centroids)),
                'spectral_rolloff_mean': float(np.mean(spectral_rolloff)),
                'spectral_bandwidth_mean': float(np.mean(spectral_bandwidth)),
                'spectral_contrast_mean': float(np.mean(spectral_contrast)),
                'spectral_flatness_mean': float(np.mean(spectral_flatness)),
                'zero_crossing_rate_mean': float(np.mean(zcr))
            }
        except Exception as e:
            return {
                'spectral_centroid_mean': 0.0,
                'spectral_centroid_std': 0.0,
                'spectral_rolloff_mean': 0.0,
                'spectral_bandwidth_mean': 0.0,
                'spectral_contrast_mean': 0.0,
                'spectral_flatness_mean': 0.0,
                'zero_crossing_rate_mean': 0.0,
                'error': str(e)
            }
    
    def _analyze_energy_features(self):
        """Analyze energy and intensity features"""
        # RMS energy
        rms = librosa.feature.rms(y=self.y)[0]
        
        # Short-time energy
        frame_length = 2048
        hop_length = 512
        energy = np.array([
            sum(abs(self.y[i:i+frame_length]**2))
            for i in range(0, len(self.y), hop_length)
        ])
        
        # Dynamic range
        dynamic_range = float(np.max(rms) - np.min(rms))
        
        return {
            'rms_energy_mean': float(np.mean(rms)),
            'rms_energy_std': float(np.std(rms)),
            'energy_mean': float(np.mean(energy)),
            'energy_std': float(np.std(energy)),
            'dynamic_range': dynamic_range
        }
    
    def _analyze_formants(self):
        """Analyze formant frequencies using Parselmouth"""
        try:
            sound = parselmouth.Sound(self.audio_path)
            formant = call(sound, "To Formant (burg)", 0.0, 5, 5500, 0.025, 50)
            
            # Get formant values at different time points
            num_frames = call(formant, "Get number of frames")
            
            f1_values = []
            f2_values = []
            f3_values = []
            
            for i in range(1, min(num_frames + 1, 100)):
                f1 = call(formant, "Get value at time", 1, i * self.duration / num_frames, "Hertz", "Linear")
                f2 = call(formant, "Get value at time", 2, i * self.duration / num_frames, "Hertz", "Linear")
                f3 = call(formant, "Get value at time", 3, i * self.duration / num_frames, "Hertz", "Linear")
                
                if not np.isnan(f1):
                    f1_values.append(f1)
                if not np.isnan(f2):
                    f2_values.append(f2)
                if not np.isnan(f3):
                    f3_values.append(f3)
            
            return {
                'f1_mean': float(np.mean(f1_values)) if f1_values else 0.0,
                'f2_mean': float(np.mean(f2_values)) if f2_values else 0.0,
                'f3_mean': float(np.mean(f3_values)) if f3_values else 0.0,
                'f1_std': float(np.std(f1_values)) if f1_values else 0.0,
                'f2_std': float(np.std(f2_values)) if f2_values else 0.0,
                'f3_std': float(np.std(f3_values)) if f3_values else 0.0
            }
        except Exception as e:
            return {
                'f1_mean': 0.0,
                'f2_mean': 0.0,
                'f3_mean': 0.0,
                'f1_std': 0.0,
                'f2_std': 0.0,
                'f3_std': 0.0,
                'error': str(e)
            }
    
    def _analyze_rhythm(self):
        """Analyze rhythm and timing features"""
        # Onset strength
        onset_env = librosa.onset.onset_strength(y=self.y, sr=self.sr)
        
        # Tempogram
        tempogram = librosa.feature.tempogram(onset_envelope=onset_env, sr=self.sr)
        
        # Rhythm patterns
        rhythm_strength = float(np.mean(onset_env))
        rhythm_variability = float(np.std(onset_env))
        
        return {
            'rhythm_strength': rhythm_strength,
            'rhythm_variability': rhythm_variability,
            'tempogram_mean': float(np.mean(tempogram))
        }
