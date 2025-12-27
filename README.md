# 🚀 Udaan — Rural Job & Livelihood Platform

> Empowering rural India through hyperlocal job access

**Udaan** is a mobile-first, low-data web platform that connects rural workers with local employers, enabling quick, trustworthy, and nearby employment without migration.

Built for **Square Hacks 2025 @ IIT Delhi** by **Team Udaan (IILM University, Gurugram)**.

---

## 🌾 Problem Statement

Millions of rural workers in India struggle to find nearby jobs and rely on informal hiring methods. Employers also face difficulty in finding trusted local labor.

**Udaan solves this** by providing a simple, hyperlocal digital hiring platform.

---

## ✨ Features

### 👷 Worker
- Email OTP login (no passwords)
- Browse nearby jobs
- Apply with one click
- Voice-enabled AI assistant
- Mobile-first, low-data design

### 🧑‍💼 Employer
- Post jobs easily
- View applications
- Hire verified local workers
- Role-based dashboard

### 🤖 AI & Accessibility
- Voice input using Whisper AI
- AI assistant for job queries
- Speech-to-text & text-to-speech
- Built for low-literacy users

---

## 🛠️ Tech Stack

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend
- Supabase
  - PostgreSQL
  - Email OTP Authentication
  - Row Level Security (RLS)

### AI
- Whisper AI (Speech-to-Text)
- Gemini / OpenAI (AI assistant)

---

## 🧩 Architecture

Next.js Frontend  
Supabase Auth (Email OTP)  
PostgreSQL (RLS)  
AI Layer (Whisper + Gemini)

---

## 🔐 Authentication Flow

1. User enters email
2. Receives OTP
3. OTP verification
4. Role selection (Worker / Employer)
5. Dashboard access

---

## 🗄️ Database Tables

- users
- worker_profile
- employer_profile
- jobs
- applications

All tables secured using **Row Level Security (RLS)**.

---

## 🎤 Voice Assistant Flow

1. User speaks
2. Whisper converts speech to text
3. AI processes query
4. Response converted to audio
5. Audio reply delivered

---

## ⚙️ Setup Instructions

```bash
git clone https://github.com/YOUR_USERNAME/udaan.git
cd udaan
npm install
npm run dev
```

Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=YOUR_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Open `http://localhost:3000`

---

## 📈 Impact

- Reduces rural-urban migration
- Encourages local hiring
- Scalable across India
- Supports multilingual expansion

---

## 👥 Team Udaan

- Divya Borhra — Team Leader  
- Adarsh Mishra  
- Palak Rai  
- Sidharth Singh  

**IILM University, Gurugram**

---

## 🏆 Hackathon

Built for **Square Hacks 2025**  
Hosted at **IIT Delhi**

---

## 📜 License

MIT License
