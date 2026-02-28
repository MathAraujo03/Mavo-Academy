import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database('mavo_academy.db');

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT NOT NULL, -- admin, secretary, media, teacher, student
    phone TEXT,
    cpf TEXT,
    photo_url TEXT,
    polo TEXT -- I, II
  );

  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    instrument TEXT,
    status TEXT, -- active, inactive, late
    contract_url TEXT,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS classes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    teacher_id INTEGER,
    student_id INTEGER,
    date TEXT,
    time TEXT,
    status TEXT, -- scheduled, completed, student_missed, teacher_missed
    performance_report TEXT,
    FOREIGN KEY(teacher_id) REFERENCES users(id),
    FOREIGN KEY(student_id) REFERENCES students(id)
  );

  CREATE TABLE IF NOT EXISTS financial (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT, -- income, expense
    category TEXT,
    amount REAL,
    date TEXT,
    description TEXT,
    polo TEXT
  );

  CREATE TABLE IF NOT EXISTS media_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    description TEXT,
    scheduled_date TEXT,
    status TEXT, -- pending, posted, rescheduled
    image_url TEXT
  );
`);

// Seed initial admin if not exists
const adminExists = db.prepare('SELECT * FROM users WHERE role = ?').get('admin');
if (!adminExists) {
  db.prepare('INSERT INTO users (name, email, password, role, polo) VALUES (?, ?, ?, ?, ?)')
    .run('Administrador Mavo', 'admin@mavoacademy.com', 'admin123', 'admin', 'I');
  
  // Seed some other roles for demo
  db.prepare('INSERT INTO users (name, email, password, role, polo) VALUES (?, ?, ?, ?, ?)')
    .run('Secretária Maria', 'secretary@mavoacademy.com', 'sec123', 'secretary', 'I');
  db.prepare('INSERT INTO users (name, email, password, role, polo) VALUES (?, ?, ?, ?, ?)')
    .run('Mídia João', 'media@mavoacademy.com', 'midia123', 'media', 'I');
  db.prepare('INSERT INTO users (name, email, password, role, polo) VALUES (?, ?, ?, ?, ?)')
    .run('Prof. Ricardo', 'teacher@mavoacademy.com', 'prof123', 'teacher', 'I');
  db.prepare('INSERT INTO users (name, email, password, role, polo) VALUES (?, ?, ?, ?, ?)')
    .run('Aluno Gabriel', 'student@mavoacademy.com', 'aluno123', 'student', 'I');
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.post('/api/register', (req, res) => {
    const { name, email, password, role, polo } = req.body;
    try {
      const result = db.prepare('INSERT INTO users (name, email, password, role, polo) VALUES (?, ?, ?, ?, ?)')
        .run(name, email, password, role || 'student', polo || 'I');
      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(result.lastInsertRowid);
      res.json({ success: true, user });
    } catch (error: any) {
      if (error.message.includes('UNIQUE constraint failed')) {
        res.status(400).json({ success: false, message: 'E-mail já cadastrado' });
      } else {
        res.status(500).json({ success: false, message: 'Erro ao cadastrar usuário' });
      }
    }
  });

  app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = db.prepare('SELECT * FROM users WHERE email = ? AND password = ?').get(email, password);
    if (user) {
      res.json({ success: true, user });
    } else {
      res.status(401).json({ success: false, message: 'Credenciais inválidas' });
    }
  });

  app.get('/api/dashboard/stats', (req, res) => {
    const totalStudents = db.prepare('SELECT COUNT(*) as count FROM students').get().count;
    const lateStudents = db.prepare("SELECT COUNT(*) as count FROM students WHERE status = 'late'").get().count;
    const todayClasses = db.prepare("SELECT COUNT(*) as count FROM classes WHERE date = date('now')").get().count;
    
    res.json({ totalStudents, lateStudents, todayClasses });
  });

  app.get('/api/financial/summary', (req, res) => {
    const income = db.prepare("SELECT SUM(amount) as total FROM financial WHERE type = 'income'").get().total || 0;
    const expense = db.prepare("SELECT SUM(amount) as total FROM financial WHERE type = 'expense'").get().total || 0;
    res.json({ income, expense, balance: income - expense });
  });

  // Vite Integration
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
