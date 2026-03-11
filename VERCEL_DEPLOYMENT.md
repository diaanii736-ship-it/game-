# Deployment Guide untuk Vercel

## Setup untuk Deployment

### 1. Frontend (Mawxin21 User Interface)

**Deploy ke Vercel:**
```bash
cd frontend
npm run build
# Upload ke Vercel atau gunakan: vercel --prod
```

**Environment Variables di Vercel:**
- `REACT_APP_API_URL`: URL backend API (contoh: `https://api-mawxin21.vercel.app`)

---

### 2. Backend (Node.js Express API)

**Deploy ke Vercel:**
```bash
cd backend
vercel --prod
```

**Environment Variables di Vercel Dashboard:**
```
DB_HOST=your_postgres_host
DB_PORT=5432
DB_NAME=mawxin21_db
DB_USER=your_db_user
DB_PASSWORD=your_db_password
REDIS_HOST=your_redis_host
REDIS_PORT=6379
RABBITMQ_URL=amqp://your_rabbitmq_url
JWT_SECRET=your_super_secret_key
FRONTEND_URL=https://mawxin21.vercel.app
ADMIN_URL=https://admin-mawxin21.vercel.app
QRIS_URL=https://example.com/qris
PORT=3000
```

---

### 3. Admin Panel

**Deploy ke Vercel:**
```bash
cd admin
npm run build
# Upload ke Vercel atau: vercel --prod
```

**Environment Variables:**
- `REACT_APP_API_URL`: URL backend API

---

## Langkah-Langkah Deployment:

### Step 1: Persiapan
1. Install Vercel CLI: `npm i -g vercel`
2. Login ke akun Vercel: `vercel login`
3. Pastikan semua file sudah di-commit ke Git

### Step 2: Deploy Frontend
```bash
cd frontend
vercel --prod
# Ikuti instruksi di layar
```

### Step 3: Deploy Backend
```bash
cd backend
vercel --prod
# Ikuti instruksi di layar
# Setelah deploy, catat URL API (contoh: https://api-mawxin21.vercel.app)
```

### Step 4: Update Frontend Environment
- Di Vercel Dashboard untuk frontend project
- Settings → Environment Variables
- Tambahkan `REACT_APP_API_URL` = URL backend yang sudah di-deploy

### Step 5: Redeploy Frontend
```bash
cd frontend
vercel --prod
# Ini akan menggunakan environment variable yang baru
```

### Step 6: Deploy Admin Panel
```bash
cd admin
vercel --prod
# Tambahkan `REACT_APP_API_URL` ke environment variables
vercel --prod
```

---

## Database & Services

Anda perlu menyediakan:

### PostgreSQL
- Gunakan managed PostgreSQL di:
  - **Supabase** (free tier tersedia)
  - **Railway** 
  - **Heroku Postgres**
  - **AWS RDS**

### Redis
- Gunakan managed Redis:
  - **Redis Cloud** (free tier)
  - **Upstash**
  - **Railway**

### RabbitMQ
- Gunakan managed RabbitMQ:
  - **CloudAMQP**
  - **Railway**

---

## Testing Domain

Setelah deploy:
- **Frontend**: `https://mawxin21.vercel.app` (atau custom domain)
- **Admin**: `https://admin-mawxin21.vercel.app` (atau custom domain)
- **Backend API**: `https://api-mawxin21.vercel.app` (atau custom domain)

---

## Troubleshooting

### Error: Connection Refused
- Cek database credentials di environment variables
- Pastikan database sudah accessible dari Vercel (whitelist IP)

### Error: Module not found
- Pastikan semua dependencies di install: `npm install`
- Cek `package.json` sudah lengkap

### Frontend tidak bisa connect ke backend
- Cek `REACT_APP_API_URL` di frontend environment variables
- Pastikan backend API sudah running
- Cek CORS settings di backend

---

## Cara Mengatur Custom Domain

1. Di Vercel Dashboard
2. Masuk ke project
3. Buka "Settings" → "Domains"
4. Tambahkan custom domain Anda
5. Update DNS records sesuai instruksi Vercel

---

## Monitoring & Logs

Di Vercel Dashboard:
- **Deployments**: lihat history deployment
- **Functions**: lihat usage dan logs
- **Analytics**: performance metrics

---

## Notes Penting

- Pastikan `.env.example` disediakan untuk dokumentasi
- Jangan commit `.env` file ke Git (gunakan `.gitignore`)
- Setiap perubahan di Git akan auto-deploy di Vercel (jika auto-deploy enabled)
- Database & Redis harus accessible dari IP Vercel
