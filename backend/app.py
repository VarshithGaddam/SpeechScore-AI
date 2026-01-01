from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
from werkzeug.utils import secure_filename
from voice_analyzer import VoiceAnalyzer
from melody_analyzer import MelodyAnalyzer
from ai_insights import AIInsightsGenerator
import json
from datetime import datetime
import librosa

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'wav', 'mp3', 'm4a', 'flac', 'ogg'}
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB

os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER
app.config['MAX_CONTENT_LENGTH'] = MAX_FILE_SIZE

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({'status': 'healthy', 'message': 'Audio Analysis API is running'})

@app.route('/api/analyze/voice', methods=['POST'])
def analyze_voice():
    """Analyze voice/speech audio with multiple file comparison"""
    try:
        # Check for multiple audio files
        audio_files = request.files.getlist('audios')
        
        if not audio_files or len(audio_files) == 0:
            return jsonify({'error': 'No audio files provided'}), 400
        
        all_results = []
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        
        for idx, file in enumerate(audio_files):
            if file.filename == '':
                continue
            
            if not allowed_file(file.filename):
                continue
            
            # Save uploaded file
            filename = secure_filename(file.filename)
            filename = f"{timestamp}_{idx}_{filename}"
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)
            
            # Analyze voice
            analyzer = VoiceAnalyzer(filepath)
            results = analyzer.analyze()
            
            # Generate AI insights
            ai_generator = AIInsightsGenerator()
            ai_insights = ai_generator.generate_voice_insights(results)
            results['ai_insights'] = ai_insights
            
            # Add metadata
            results['metadata'] = {
                'filename': file.filename,
                'duration': analyzer.duration,
                'sample_rate': analyzer.sr,
                'analysis_timestamp': datetime.now().isoformat()
            }
            
            # Calculate overall score for ranking
            overall_score = ai_insights['overall_assessment']['score']
            
            all_results.append({
                'filename': file.filename,
                'overall_score': overall_score,
                'full_analysis': results
            })
            
            # Clean up uploaded file
            os.remove(filepath)
        
        if len(all_results) == 0:
            return jsonify({'error': 'No valid audio files provided'}), 400
        
        # Sort by overall score (highest first)
        all_results.sort(key=lambda x: x['overall_score'], reverse=True)
        
        # Prepare response
        if len(all_results) > 1:
            # Multiple files - return all analyses with leaderboard
            response = {
                'is_multiple': True,  # Flag for frontend
                'top_performer': all_results[0]['filename'],
                'top_analysis': all_results[0]['full_analysis'],
                'all_analyses': [
                    {
                        'filename': r['filename'],
                        'overall_score': r['overall_score'],
                        'analysis': r['full_analysis']
                    }
                    for r in all_results
                ],
                'leaderboard': [
                    {
                        'filename': r['filename'],
                        'overall_score': r['overall_score']
                    }
                    for r in all_results
                ],
                'metadata': {
                    'num_files': len(all_results),
                    'analysis_timestamp': datetime.now().isoformat()
                }
            }
            print(f"Returning multiple file analysis for {len(all_results)} files")
        else:
            # Single file
            response = all_results[0]['full_analysis']
            response['metadata']['num_files'] = 1
            response['is_multiple'] = False
            print(f"Returning single file analysis")
        
        return jsonify(response)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/analyze/melody', methods=['POST'])
def analyze_melody():
    """Analyze melody/singing audio with multiple reference comparisons"""
    try:
        if 'audio' not in request.files:
            return jsonify({'error': 'No audio file provided'}), 400
        
        file = request.files['audio']
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': 'Invalid file format'}), 400
        
        # Save uploaded file
        filename = secure_filename(file.filename)
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        filename = f"{timestamp}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Check for multiple reference tracks
        reference_files = request.files.getlist('references')
        comparisons = []
        
        if reference_files and len(reference_files) > 0:
            for idx, ref_file in enumerate(reference_files):
                if ref_file.filename != '' and allowed_file(ref_file.filename):
                    ref_filename = secure_filename(ref_file.filename)
                    ref_filename = f"{timestamp}_ref{idx}_{ref_filename}"
                    reference_path = os.path.join(app.config['UPLOAD_FOLDER'], ref_filename)
                    ref_file.save(reference_path)
                    
                    # Analyze with this reference
                    analyzer = MelodyAnalyzer(filepath, reference_path)
                    comparison_result = analyzer.analyze()
                    
                    # Add reference info
                    if 'melody_comparison' in comparison_result:
                        comparison_result['melody_comparison']['reference_name'] = ref_file.filename
                        comparisons.append({
                            'reference_name': ref_file.filename,
                            'similarity_percentage': comparison_result['melody_comparison']['similarity_percentage'],
                            'full_analysis': comparison_result
                        })
                    
                    # Clean up reference file
                    os.remove(reference_path)
        
        # If we have comparisons, sort by similarity and return top performer
        if comparisons:
            comparisons.sort(key=lambda x: x['similarity_percentage'], reverse=True)
            results = comparisons[0]['full_analysis']
            results['all_comparisons'] = [
                {
                    'reference_name': c['reference_name'],
                    'similarity_percentage': c['similarity_percentage']
                }
                for c in comparisons
            ]
            results['top_match'] = comparisons[0]['reference_name']
        else:
            # No reference, just analyze the audio
            analyzer = MelodyAnalyzer(filepath)
            results = analyzer.analyze()
        
        # Generate AI insights
        ai_generator = AIInsightsGenerator()
        ai_insights = ai_generator.generate_melody_insights(results)
        results['ai_insights'] = ai_insights
        
        # Add metadata
        y, sr = librosa.load(filepath, sr=None)
        duration = len(y) / sr
        results['metadata'] = {
            'filename': file.filename,
            'duration': duration,
            'sample_rate': sr,
            'has_reference': len(comparisons) > 0,
            'num_references': len(comparisons),
            'analysis_timestamp': datetime.now().isoformat()
        }
        
        # Clean up uploaded file
        os.remove(filepath)
        
        return jsonify(results)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/download-report', methods=['POST'])
def download_report():
    """Generate and download analysis report"""
    try:
        data = request.json
        
        # Create report content
        report = generate_report(data)
        
        # Save to file
        report_filename = f"analysis_report_{datetime.now().strftime('%Y%m%d_%H%M%S')}.txt"
        report_path = os.path.join(app.config['UPLOAD_FOLDER'], report_filename)
        
        with open(report_path, 'w') as f:
            f.write(report)
        
        return send_file(report_path, as_attachment=True, download_name=report_filename)
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def generate_report(data):
    """Generate formatted text report from analysis data"""
    report = "=" * 60 + "\n"
    report += "AUDIO ANALYSIS REPORT\n"
    report += "=" * 60 + "\n\n"
    
    if 'metadata' in data:
        report += "METADATA\n"
        report += "-" * 60 + "\n"
        for key, value in data['metadata'].items():
            report += f"{key.replace('_', ' ').title()}: {value}\n"
        report += "\n"
    
    # Format analysis results
    for section, content in data.items():
        if section != 'metadata' and isinstance(content, dict):
            report += f"{section.upper().replace('_', ' ')}\n"
            report += "-" * 60 + "\n"
            report += format_section(content)
            report += "\n"
    
    return report

def format_section(data, indent=0):
    """Recursively format nested dictionaries"""
    result = ""
    for key, value in data.items():
        if isinstance(value, dict):
            result += "  " * indent + f"{key.replace('_', ' ').title()}:\n"
            result += format_section(value, indent + 1)
        else:
            if isinstance(value, float):
                value = f"{value:.4f}"
            result += "  " * indent + f"{key.replace('_', ' ').title()}: {value}\n"
    return result

if __name__ == '__main__':
    app.run(debug=True, port=5000)
