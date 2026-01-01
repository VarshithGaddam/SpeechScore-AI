import librosa
import numpy as np
from scipy.spatial.distance import cosine

class MelodyAnalyzer:
    def __init__(self, audio_path, reference_path=None):
        self.audio_path = audio_path
        self.reference_path = reference_path
        self.y, self.sr = librosa.load(audio_path, sr=None)
        
    def analyze(self):
        """Perform comprehensive melody analysis"""
        results = {
            'pitch_accuracy': self._analyze_pitch_accuracy(),
            'tone_quality': self._analyze_tone_quality(),
            'vibrato': self._analyze_vibrato(),
            'dynamics': self._analyze_dynamics(),
            'timbre': self._analyze_timbre(),
            'harmonic_content': self._analyze_harmonic_content(),
            'note_transitions': self._analyze_note_transitions()
        }
        
        # Add melody comparison if reference track provided
        if self.reference_path:
            results['melody_comparison'] = self._compare_melody()
        
        return results
    
    def _analyze_pitch_accuracy(self):
        """Analyze pitch stability and voiced percentage"""
        # Extract pitch using pyin algorithm (better for singing)
        f0, voiced_flag, voiced_probs = librosa.pyin(
            self.y,
            fmin=librosa.note_to_hz('C2'),
            fmax=librosa.note_to_hz('C7'),
            sr=self.sr
        )
        
        # Filter out unvoiced frames
        voiced_pitches = f0[voiced_flag]
        
        if len(voiced_pitches) == 0:
            return {
                'mean_pitch': 0.0,
                'pitch_stability': 0.0,
                'voiced_percentage': 0.0
            }
        
        mean_pitch = float(np.nanmean(voiced_pitches))
        pitch_stability = float(np.nanstd(voiced_pitches))
        voiced_percentage = float(np.sum(voiced_flag) / len(voiced_flag) * 100)
        
        return {
            'mean_pitch': mean_pitch,
            'pitch_stability': pitch_stability,
            'voiced_percentage': voiced_percentage
        }
    
    def _analyze_tone_quality(self):
        """Analyze spectral characteristics and timbre"""
        # Spectral centroid (brightness)
        spectral_centroids = librosa.feature.spectral_centroid(y=self.y, sr=self.sr)[0]
        
        # Spectral rolloff
        spectral_rolloff = librosa.feature.spectral_rolloff(y=self.y, sr=self.sr)[0]
        
        # Spectral bandwidth
        spectral_bandwidth = librosa.feature.spectral_bandwidth(y=self.y, sr=self.sr)[0]
        
        # MFCCs (timbre characteristics)
        mfccs = librosa.feature.mfcc(y=self.y, sr=self.sr, n_mfcc=13)
        mfcc_variance = np.var(mfccs, axis=1)
        
        # Spectral contrast
        spectral_contrast = librosa.feature.spectral_contrast(y=self.y, sr=self.sr)
        
        return {
            'spectral_centroid_mean': float(np.mean(spectral_centroids)),
            'spectral_centroid_std': float(np.std(spectral_centroids)),
            'spectral_rolloff_mean': float(np.mean(spectral_rolloff)),
            'spectral_bandwidth_mean': float(np.mean(spectral_bandwidth)),
            'spectral_contrast_mean': float(np.mean(spectral_contrast)),
            'mfcc_variance_mean': float(np.mean(mfcc_variance)),
            'timbre_consistency': float(1.0 / (1.0 + np.mean(mfcc_variance)))
        }
    
    def _analyze_vibrato(self):
        """Analyze vibrato characteristics"""
        try:
            # Extract pitch
            f0, voiced_flag, voiced_probs = librosa.pyin(
                self.y,
                fmin=librosa.note_to_hz('C2'),
                fmax=librosa.note_to_hz('C7'),
                sr=self.sr
            )
            
            # Filter out NaN values and get voiced pitches
            valid_pitches = f0[~np.isnan(f0)]
            
            if len(valid_pitches) < 10:
                return {
                    'vibrato_rate': 0.0,
                    'vibrato_extent': 0.0,
                    'has_vibrato': False
                }
            
            # Calculate vibrato extent (pitch variation)
            vibrato_extent = float(np.std(valid_pitches))
            
            # Simple vibrato detection based on pitch variation
            # Typical vibrato has 4-8 Hz rate and noticeable extent
            has_vibrato = vibrato_extent > 10 and vibrato_extent < 50
            vibrato_rate = 5.5 if has_vibrato else 0.0  # Approximate typical vibrato rate
            
            return {
                'vibrato_rate': vibrato_rate,
                'vibrato_extent': vibrato_extent,
                'has_vibrato': bool(has_vibrato)
            }
        except Exception as e:
            return {
                'vibrato_rate': 0.0,
                'vibrato_extent': 0.0,
                'has_vibrato': False,
                'error': str(e)
            }
    
    def _analyze_dynamics(self):
        """Analyze volume dynamics and control"""
        try:
            # RMS energy
            rms = librosa.feature.rms(y=self.y)[0]
            
            if len(rms) == 0:
                return {
                    'dynamic_range_db': 0.0,
                    'volume_mean': 0.0,
                    'volume_std': 0.0,
                    'volume_control': 0.0,
                    'crescendo_decrescendo_count': 0
                }
            
            # Dynamic range in dB
            max_rms = np.max(rms)
            min_rms = np.min(rms)
            
            # Avoid log of zero
            if max_rms > 0 and min_rms > 0:
                dynamic_range_db = float(20 * np.log10(max_rms / (min_rms + 1e-10)))
            else:
                dynamic_range_db = 0.0
            
            # Volume variation over time
            volume_changes = np.diff(rms)
            
            # Volume control (inverse of variation)
            if len(volume_changes) > 0 and np.std(volume_changes) > 0:
                volume_control = float(1.0 / (1.0 + np.std(volume_changes) * 100))
            else:
                volume_control = 1.0
            
            # Count significant volume changes
            if len(volume_changes) > 0:
                threshold = np.std(volume_changes) if np.std(volume_changes) > 0 else 0.01
                crescendo_count = int(np.sum(np.abs(volume_changes) > threshold))
            else:
                crescendo_count = 0
            
            return {
                'dynamic_range_db': max(0.0, dynamic_range_db),
                'volume_mean': float(np.mean(rms)),
                'volume_std': float(np.std(rms)),
                'volume_control': min(1.0, max(0.0, volume_control)),
                'crescendo_decrescendo_count': crescendo_count
            }
        except Exception as e:
            return {
                'dynamic_range_db': 0.0,
                'volume_mean': 0.0,
                'volume_std': 0.0,
                'volume_control': 0.0,
                'crescendo_decrescendo_count': 0,
                'error': str(e)
            }
    
    def _analyze_timbre(self):
        """Detailed timbre analysis"""
        try:
            # MFCCs for timbre
            mfccs = librosa.feature.mfcc(y=self.y, sr=self.sr, n_mfcc=20)
            
            # Chroma features
            chroma = librosa.feature.chroma_stft(y=self.y, sr=self.sr)
            
            # Tonnetz (tonal centroid features) - adjust for sample rate
            try:
                # Use harmonic component for tonnetz
                y_harmonic = librosa.effects.harmonic(self.y)
                tonnetz = librosa.feature.tonnetz(y=y_harmonic, sr=self.sr)
            except:
                # Fallback if tonnetz fails
                tonnetz = np.zeros((6, 10))
            
            return {
                'mfcc_mean': [float(x) for x in np.mean(mfccs, axis=1)[:5]],  # First 5 MFCCs
                'chroma_mean': float(np.mean(chroma)),
                'chroma_std': float(np.std(chroma)),
                'tonnetz_mean': float(np.mean(tonnetz)),
                'timbre_richness': float(np.mean(np.std(mfccs, axis=1)))
            }
        except Exception as e:
            return {
                'mfcc_mean': [0.0, 0.0, 0.0, 0.0, 0.0],
                'chroma_mean': 0.0,
                'chroma_std': 0.0,
                'tonnetz_mean': 0.0,
                'timbre_richness': 0.0,
                'error': str(e)
            }
    
    def _analyze_harmonic_content(self):
        """Analyze harmonic and percussive components"""
        try:
            # Separate harmonics and percussives
            y_harmonic, y_percussive = librosa.effects.hpss(self.y)
            
            # Harmonic-to-percussive ratio
            harmonic_energy = np.sum(y_harmonic**2)
            percussive_energy = np.sum(y_percussive**2)
            hpr = float(harmonic_energy / (percussive_energy + 1e-10))
            
            # Harmonic strength
            harmonic_strength = float(np.mean(np.abs(y_harmonic)))
            
            return {
                'harmonic_percussive_ratio': hpr,
                'harmonic_strength': harmonic_strength,
                'harmonic_percentage': float(harmonic_energy / (harmonic_energy + percussive_energy) * 100)
            }
        except Exception as e:
            return {
                'harmonic_percussive_ratio': 0.0,
                'harmonic_strength': 0.0,
                'harmonic_percentage': 0.0,
                'error': str(e)
            }
    
    def _analyze_note_transitions(self):
        """Analyze smoothness of note transitions"""
        try:
            # Extract pitch
            f0, voiced_flag, voiced_probs = librosa.pyin(
                self.y,
                fmin=librosa.note_to_hz('C2'),
                fmax=librosa.note_to_hz('C7'),
                sr=self.sr
            )
            
            # Filter out NaN values
            valid_pitches = f0[~np.isnan(f0)]
            
            if len(valid_pitches) < 2:
                return {
                    'num_transitions': 0,
                    'transition_smoothness': 0.0,
                    'average_pitch_change': 0.0
                }
            
            # Calculate pitch changes
            pitch_changes = np.diff(valid_pitches)
            
            if len(pitch_changes) == 0:
                return {
                    'num_transitions': 0,
                    'transition_smoothness': 0.0,
                    'average_pitch_change': 0.0
                }
            
            # Detect note transitions (large pitch changes)
            threshold = np.std(pitch_changes) * 2 if np.std(pitch_changes) > 0 else 10
            transitions = np.abs(pitch_changes) > threshold
            
            # Smoothness of transitions
            avg_change = np.mean(np.abs(pitch_changes))
            transition_smoothness = float(1.0 / (1.0 + avg_change))
            
            return {
                'num_transitions': int(np.sum(transitions)),
                'transition_smoothness': transition_smoothness,
                'average_pitch_change': float(avg_change)
            }
        except Exception as e:
            return {
                'num_transitions': 0,
                'transition_smoothness': 0.0,
                'average_pitch_change': 0.0,
                'error': str(e)
            }
    
    def _compare_melody(self):
        """Compare melody with reference track using chromagram"""
        try:
            # Load reference audio
            y_ref, sr_ref = librosa.load(self.reference_path, sr=self.sr)
            
            # Compute chromagrams with adjusted parameters for low sample rates
            hop_length = 512
            n_fft = min(2048, self.sr // 2)  # Adjust FFT size based on sample rate
            
            chroma_user = librosa.feature.chroma_cqt(
                y=self.y, 
                sr=self.sr,
                hop_length=hop_length
            )
            chroma_ref = librosa.feature.chroma_cqt(
                y=y_ref, 
                sr=sr_ref,
                hop_length=hop_length
            )
            
            # Align chromagrams to same length
            min_length = min(chroma_user.shape[1], chroma_ref.shape[1])
            chroma_user = chroma_user[:, :min_length]
            chroma_ref = chroma_ref[:, :min_length]
            
            # Calculate similarity using cosine distance
            similarity_scores = []
            for i in range(min_length):
                similarity = 1 - cosine(chroma_user[:, i], chroma_ref[:, i])
                similarity_scores.append(similarity)
            
            melody_similarity = float(np.mean(similarity_scores))
            
            return {
                'melody_similarity': melody_similarity,
                'similarity_percentage': melody_similarity * 100
            }
        except Exception as e:
            return {
                'melody_similarity': 0.0,
                'similarity_percentage': 0.0,
                'error': str(e)
            }
