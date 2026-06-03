import sqlite3
import os

DB_PATH = 'erp_database.db'

def init_db():
    if os.path.exists(DB_PATH):
        print(f"{DB_PATH} already exists. Removing to reset...")
        os.remove(DB_PATH)
        
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    # Create Users Table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        erp_id TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        name TEXT NOT NULL,
        role TEXT NOT NULL,
        class_name TEXT
    )
    ''')

    # Create Metrics Table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS metrics (
        user_id INTEGER PRIMARY KEY,
        attendance_percentage REAL,
        pending_fees REAL,
        homework_count INTEGER,
        FOREIGN KEY (user_id) REFERENCES users(id)
    )
    ''')

    # Insert Dummy User
    cursor.execute('''
    INSERT INTO users (erp_id, password, name, role, class_name)
    VALUES ('orataro123', 'password123', 'John Doe', 'Student', 'Class 10 - A')
    ''')
    
    user_id = cursor.lastrowid
    
    # Insert Metrics for Dummy User
    cursor.execute('''
    INSERT INTO metrics (user_id, attendance_percentage, pending_fees, homework_count)
    VALUES (?, ?, ?, ?)
    ''', (user_id, 92.5, 12500.00, 3))

    conn.commit()
    conn.close()
    print("Database initialized successfully with mock data!")

if __name__ == '__main__':
    init_db()
