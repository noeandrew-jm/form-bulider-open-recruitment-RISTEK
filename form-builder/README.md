# Form Builder - Web Development RISTEK Fasilkom UI 2026

Website Form Builder seperti Google Forms dibuat dengan React + Node.js + PostgreSQL.

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: PostgreSQL
- Auth: JWT + Bcrypt

## Cara Menjalankan

### 1. Clone Repository
git clone https://github.com/noeandrew-jm/form-bulider-open-recruitment-RISTEK.git
cd form-bulider-open-recruitment-RISTEK

### 2. Setup Database PostgreSQL
Buat database bernama `formbuilder` lalu jalankan SQL:

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE forms (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  status VARCHAR(20) DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

### 3. Setup Backend
cd backend
npm install
Buat file .env berisi:
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=formbuilder
DB_USER=postgres
DB_PASSWORD=password_postgres_kamu
JWT_SECRET=rahasia_kamu
npm run dev

### 4. Setup Frontend
cd frontend
npm install
npm run dev

### 5. Buka Browser
http://localhost:5173