from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import sqlite3
import os

app = Flask(__name__, static_folder='.', static_url_path='')
CORS(app)  # Enable CORS for all routes (important if running frontend separately)

DB_PATH = 'erp_database.db'

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

@app.route('/')
def serve_index():
    return send_from_directory('.', 'index.html')

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    erp_id = data.get('erp_id')
    password = data.get('password')

    if not erp_id or not password:
        return jsonify({'success': False, 'message': 'Missing credentials'}), 400

    conn = get_db_connection()
    user = conn.execute('SELECT * FROM users WHERE erp_id = ? AND password = ?', (erp_id, password)).fetchone()
    conn.close()

    if user:
        return jsonify({
            'success': True,
            'user': {
                'id': user['id'],
                'name': user['name'],
                'role': user['role'],
                'class_name': user['class_name']
            }
        })
    else:
        return jsonify({'success': False, 'message': 'Invalid ERP ID or Password'}), 401

@app.route('/api/dashboard/<int:user_id>', methods=['GET'])
def dashboard_metrics(user_id):
    conn = get_db_connection()
    metrics = conn.execute('SELECT * FROM metrics WHERE user_id = ?', (user_id,)).fetchone()
    conn.close()

    if metrics:
        return jsonify({
            'success': True,
            'metrics': {
                'attendance': metrics['attendance_percentage'],
                'pending_fees': metrics['pending_fees'],
                'homework': metrics['homework_count']
            }
        })
    else:
        return jsonify({'success': False, 'message': 'Metrics not found'}), 404

if __name__ == '__main__':
    # Ensure database is initialized
    if not os.path.exists(DB_PATH):
        import init_db
        init_db.init_db()
    
    app.run(debug=True, port=8082)
