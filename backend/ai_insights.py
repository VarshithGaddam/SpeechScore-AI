import numpy as np

class AIInsightsGenerator:
    """Generate AI-powered insights and recommendations based on audio analysis"""
    
    def __init__(self):
        self.voice_benchmarks = {
            'wpm': {'optimal': (120, 160), 'slow': 120, 'fast': 180},
            'pitch_variation': {'monotonic': 20, 'expressive': 50},
            'hnr': {'excellent': 15, 'good': 10, 'poor': 5},
            'jitter': {'excellent': 0.01, 'good': 0.02, 'poor': 0.05},
            'shimmer': {'excellent': 0.05, 'good': 0.08, 'poor': 0.15}
        }
        
        self.melody_benchmarks = {
            'pitch_stability': {'excellent': 30, 'good': 50, 'poor': 80},
            'voiced_percentage': {'excellent': 80, 'good': 60, 'poor': 40},
            'harmonic_content': {'excellent': 80, 'good': 70, 'poor': 50}
        }
    
    def generate_voice_insights(self, analysis_results):
        """Generate AI insights for voice analysis"""
        insights = {
            'overall_assessment': self._assess_voice_overall(analysis_results),
            'strengths': self._identify_voice_strengths(analysis_results),
            'areas_for_improvement': self._identify_voice_improvements(analysis_results),
            'personalized_tips': self._generate_voice_tips(analysis_results),
            'practice_exercises': self._suggest_voice_exercises(analysis_results),
            'progress_prediction': self._predict_voice_progress(analysis_results)
        }
        return insights
    
    def generate_melody_insights(self, analysis_results):
        """Generate AI insights for melody analysis"""
        insights = {
            'overall_assessment': self._assess_melody_overall(analysis_results),
            'strengths': self._identify_melody_strengths(analysis_results),
            'areas_for_improvement': self._identify_melody_improvements(analysis_results),
            'personalized_tips': self._generate_melody_tips(analysis_results),
            'practice_exercises': self._suggest_melody_exercises(analysis_results),
            'vocal_style': self._identify_vocal_style(analysis_results)
        }
        return insights
    
    def _assess_voice_overall(self, results):
        """Overall voice quality assessment"""
        pacing = results.get('pacing', {})
        pitch = results.get('pitch', {})
        vocal_quality = results.get('vocal_quality', {})
        
        wpm = pacing.get('words_per_minute', 0)
        hnr = vocal_quality.get('hnr', 0)
        jitter = vocal_quality.get('jitter_local', 1)
        
        score = 0
        factors = []
        
        # Assess pacing
        if 120 <= wpm <= 160:
            score += 30
            factors.append("optimal speaking pace")
        elif wpm < 120:
            score += 15
            factors.append("slower pace")
        else:
            score += 20
            factors.append("faster pace")
        
        # Assess voice quality
        if hnr > 15:
            score += 35
            factors.append("excellent voice clarity")
        elif hnr > 10:
            score += 25
            factors.append("good voice quality")
        else:
            score += 10
            factors.append("voice quality needs attention")
        
        # Assess stability
        if jitter < 0.01:
            score += 35
            factors.append("very stable pitch")
        elif jitter < 0.02:
            score += 25
            factors.append("stable pitch")
        else:
            score += 10
            factors.append("pitch stability can improve")
        
        level = "Excellent" if score >= 80 else "Good" if score >= 60 else "Fair" if score >= 40 else "Needs Practice"
        
        return {
            'score': score,
            'level': level,
            'summary': f"Your voice shows {', '.join(factors)}.",
            'confidence': min(100, score + 10)
        }
    
    def _assess_melody_overall(self, results):
        """Overall melody quality assessment"""
        pitch_accuracy = results.get('pitch_accuracy', {})
        harmonic_content = results.get('harmonic_content', {})
        vibrato = results.get('vibrato', {})
        
        stability = pitch_accuracy.get('pitch_stability', 100)
        voiced_pct = pitch_accuracy.get('voiced_percentage', 0)
        harmonic_pct = harmonic_content.get('harmonic_percentage', 0)
        has_vibrato = vibrato.get('has_vibrato', False)
        
        score = 0
        factors = []
        
        # Pitch stability
        if stability < 30:
            score += 35
            factors.append("excellent pitch control")
        elif stability < 50:
            score += 25
            factors.append("good pitch control")
        else:
            score += 10
            factors.append("developing pitch control")
        
        # Voiced clarity
        if voiced_pct > 80:
            score += 25
            factors.append("clear tone production")
        elif voiced_pct > 60:
            score += 15
            factors.append("decent tone clarity")
        
        # Harmonic content
        if harmonic_pct > 80:
            score += 25
            factors.append("rich harmonic content")
        elif harmonic_pct > 70:
            score += 15
            factors.append("good tonal quality")
        
        # Vibrato bonus
        if has_vibrato:
            score += 15
            factors.append("natural vibrato")
        
        level = "Professional" if score >= 85 else "Advanced" if score >= 70 else "Intermediate" if score >= 50 else "Beginner"
        
        return {
            'score': score,
            'level': level,
            'summary': f"Your singing demonstrates {', '.join(factors)}.",
            'confidence': min(100, score + 5)
        }
    
    def _identify_voice_strengths(self, results):
        """Identify voice strengths"""
        strengths = []
        pacing = results.get('pacing', {})
        vocal_quality = results.get('vocal_quality', {})
        pitch = results.get('pitch', {})
        
        if vocal_quality.get('hnr', 0) > 15:
            strengths.append("Exceptional voice clarity and resonance")
        
        if vocal_quality.get('jitter_local', 1) < 0.01:
            strengths.append("Outstanding pitch stability")
        
        if 120 <= pacing.get('words_per_minute', 0) <= 160:
            strengths.append("Perfect speaking pace for engagement")
        
        if not pitch.get('monotonic', True) and pitch.get('std', 0) > 30:
            strengths.append("Expressive and dynamic pitch variation")
        
        if pacing.get('pause_percentage', 100) < 20:
            strengths.append("Excellent speech fluency")
        
        return strengths if strengths else ["Keep practicing to develop your strengths!"]
    
    def _identify_melody_strengths(self, results):
        """Identify melody strengths"""
        strengths = []
        pitch_accuracy = results.get('pitch_accuracy', {})
        harmonic_content = results.get('harmonic_content', {})
        vibrato = results.get('vibrato', {})
        dynamics = results.get('dynamics', {})
        
        if pitch_accuracy.get('pitch_stability', 100) < 30:
            strengths.append("Excellent pitch accuracy and control")
        
        if harmonic_content.get('harmonic_percentage', 0) > 80:
            strengths.append("Beautiful, clean tone quality")
        
        if vibrato.get('has_vibrato', False):
            strengths.append("Natural vibrato technique")
        
        if dynamics.get('dynamic_range_db', 0) > 30:
            strengths.append("Great dynamic expression")
        
        if pitch_accuracy.get('voiced_percentage', 0) > 80:
            strengths.append("Consistent tone production")
        
        return strengths if strengths else ["You're building your foundation - keep singing!"]
    
    def _identify_voice_improvements(self, results):
        """Identify areas for improvement in voice"""
        improvements = []
        pacing = results.get('pacing', {})
        vocal_quality = results.get('vocal_quality', {})
        pitch = results.get('pitch', {})
        
        wpm = pacing.get('words_per_minute', 0)
        if wpm < 100:
            improvements.append({
                'area': 'Speaking Pace',
                'issue': 'Speaking too slowly',
                'target': 'Increase to 120-160 WPM',
                'priority': 'high'
            })
        elif wpm > 200:
            improvements.append({
                'area': 'Speaking Pace',
                'issue': 'Speaking too quickly',
                'target': 'Slow down to 120-160 WPM',
                'priority': 'high'
            })
        
        if vocal_quality.get('hnr', 0) < 10:
            improvements.append({
                'area': 'Voice Quality',
                'issue': 'Low harmonics-to-noise ratio',
                'target': 'Improve to HNR > 15 dB',
                'priority': 'high'
            })
        
        if pitch.get('monotonic', False):
            improvements.append({
                'area': 'Expressiveness',
                'issue': 'Monotonic speech pattern',
                'target': 'Add more pitch variation',
                'priority': 'medium'
            })
        
        if pacing.get('pause_percentage', 0) > 40:
            improvements.append({
                'area': 'Fluency',
                'issue': 'Too many pauses',
                'target': 'Reduce pause time to < 20%',
                'priority': 'medium'
            })
        
        return improvements if improvements else [{'area': 'Overall', 'issue': 'None', 'target': 'Maintain current performance', 'priority': 'low'}]
    
    def _identify_melody_improvements(self, results):
        """Identify areas for improvement in melody"""
        improvements = []
        pitch_accuracy = results.get('pitch_accuracy', {})
        dynamics = results.get('dynamics', {})
        vibrato = results.get('vibrato', {})
        
        if pitch_accuracy.get('pitch_stability', 0) > 60:
            improvements.append({
                'area': 'Pitch Control',
                'issue': 'Pitch instability',
                'target': 'Reduce variation to < 40 Hz',
                'priority': 'high'
            })
        
        if dynamics.get('dynamic_range_db', 0) < 15:
            improvements.append({
                'area': 'Dynamics',
                'issue': 'Limited dynamic range',
                'target': 'Increase to > 20 dB',
                'priority': 'medium'
            })
        
        if not vibrato.get('has_vibrato', False) and pitch_accuracy.get('voiced_percentage', 0) > 70:
            improvements.append({
                'area': 'Technique',
                'issue': 'No vibrato detected',
                'target': 'Develop natural vibrato',
                'priority': 'low'
            })
        
        return improvements if improvements else [{'area': 'Overall', 'issue': 'None', 'target': 'Excellent performance!', 'priority': 'low'}]
    
    def _generate_voice_tips(self, results):
        """Generate personalized voice tips"""
        tips = []
        pacing = results.get('pacing', {})
        vocal_quality = results.get('vocal_quality', {})
        
        if pacing.get('words_per_minute', 0) < 120:
            tips.append("Try reading aloud with a metronome to increase your pace naturally")
        
        if vocal_quality.get('hnr', 0) < 12:
            tips.append("Practice humming exercises to improve vocal resonance")
            tips.append("Stay hydrated - drink water 30 minutes before speaking")
        
        if pacing.get('pause_percentage', 0) > 30:
            tips.append("Practice breathing exercises to reduce unnecessary pauses")
        
        tips.append("Record yourself daily to track improvement over time")
        
        return tips
    
    def _generate_melody_tips(self, results):
        """Generate personalized melody tips"""
        tips = []
        pitch_accuracy = results.get('pitch_accuracy', {})
        
        if pitch_accuracy.get('pitch_stability', 0) > 50:
            tips.append("Practice long tones with a tuner to improve pitch stability")
            tips.append("Try singing scales slowly, focusing on each note")
        
        tips.append("Warm up your voice for 10 minutes before singing")
        tips.append("Record and compare your singing with the original")
        
        return tips
    
    def _suggest_voice_exercises(self, results):
        """Suggest practice exercises for voice"""
        exercises = [
            {
                'name': 'Breath Control',
                'description': 'Inhale for 4 counts, hold for 4, exhale for 8',
                'duration': '5 minutes',
                'frequency': 'Daily'
            },
            {
                'name': 'Pitch Variation',
                'description': 'Read a paragraph with exaggerated emotion',
                'duration': '10 minutes',
                'frequency': '3x per week'
            },
            {
                'name': 'Articulation',
                'description': 'Practice tongue twisters at varying speeds',
                'duration': '5 minutes',
                'frequency': 'Daily'
            }
        ]
        return exercises
    
    def _suggest_melody_exercises(self, results):
        """Suggest practice exercises for melody"""
        exercises = [
            {
                'name': 'Scale Practice',
                'description': 'Sing major scales up and down slowly',
                'duration': '10 minutes',
                'frequency': 'Daily'
            },
            {
                'name': 'Interval Training',
                'description': 'Practice jumping between notes accurately',
                'duration': '15 minutes',
                'frequency': '4x per week'
            },
            {
                'name': 'Sustained Notes',
                'description': 'Hold single notes for 10+ seconds',
                'duration': '5 minutes',
                'frequency': 'Daily'
            }
        ]
        return exercises
    
    def _predict_voice_progress(self, results):
        """Predict potential progress timeline"""
        vocal_quality = results.get('vocal_quality', {})
        hnr = vocal_quality.get('hnr', 0)
        
        if hnr > 15:
            timeline = "1-2 months"
            goal = "Master advanced speaking techniques"
        elif hnr > 10:
            timeline = "2-3 months"
            goal = "Achieve professional-level clarity"
        else:
            timeline = "3-6 months"
            goal = "Build strong vocal foundation"
        
        return {
            'timeline': timeline,
            'goal': goal,
            'confidence': 'high' if hnr > 10 else 'medium'
        }
    
    def _identify_vocal_style(self, results):
        """Identify singing style characteristics"""
        vibrato = results.get('vibrato', {})
        dynamics = results.get('dynamics', {})
        pitch_accuracy = results.get('pitch_accuracy', {})
        
        styles = []
        
        if vibrato.get('has_vibrato', False):
            styles.append('Classical/Opera influenced')
        
        if dynamics.get('dynamic_range_db', 0) > 30:
            styles.append('Expressive/Emotional')
        
        if pitch_accuracy.get('pitch_stability', 100) < 30:
            styles.append('Precise/Technical')
        
        return styles if styles else ['Developing personal style']
