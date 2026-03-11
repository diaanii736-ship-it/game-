# Quick Start Guide - Mawxin21

## Setup Lokal (Untuk Development)

### 1. Clone Repository
```bash
git clone <repo-url>
cd game-
```

### 2. Setup Backend

```bash
cd backend

# Copy environment file
cp .env.example .env

# Edit .env dengan konfigurasi lokal Anda:
# - DB_HOST: localhost
# - DB_PASSWORD: password Anda
# - JWT_SECRET: secret key

# Install dependencies
npm install

# Start backend
npm run dev
# Backend akan berjalan di http://localhost:5000
```

### 3. Setup Frontend

```bash
cd ../frontend

# Copy environment file
cp .env.example .env
# .env harus berisi: REACT_APP_API_URL=http://localhost:5000

# Install dependencies
npm install

# Start frontend
npm start
# Frontend akan berjalan di http://localhost:3000
```

### 4. Setup Admin Panel

```bash
cd ../admin

# Copy environment file
cp .env.example .env
# .env harus berisi: REACT_APP_API_URL=http://localhost:5000

# Install dependencies
npm install

# Start admin panel
npm start
# Admin akan berjalan di http://localhost:3001 (atau port lain yang tersedia)
```

---

## Deployment ke Vercel

### Prerequisites
- Akun Vercel ([vercel.com](https://vercel.com))
- Vercel CLI: `npm i -g vercel`
- Database (Supabase, Railway, atau lainnya)
- Redis (Redis Cloud, Upstash, atau Railway)

### Deploy Steps

#### 1. Deploy Backend API
```bash
cd backend
vercel --prod
```
- Pilih project name (contoh: `mawxin21-api`)
- Vercel akan meminta additional config
- **CATAT URL** yang diberikan (contoh: `https://mawxin21-api.vercel.app`)

#### 2. Set Backend Environment Variables
Di Vercel Dashboard:
1. Masuk project backend
2. Settings → Environment Variables
3. Tambahkan:
   ```
   DB_HOST = (dari Supabase/Railway)
   DB_PORT = 5432
   DB_NAME = mawxin21_db
   DB_USER = (dari Supabase/Railway)
   DB_PASSWORD = (dari Supabase/Railway)
   REDIS_HOST = (dari Redis Cloud/Upstash)
   REDIS_PORT = 6379
   RABBITMQ_URL = amqp://(dari CloudAMQP)
   JWT_SECRET = your-secret-key-change-this
   FRONTEND_URL = https://mawxin21.vercel.app
   ADMIN_URL = https://admin-mawxin21.vercel.app
   QRIS_URL = https://your-qris-link
   ```

#### 3. Deploy Frontend
```bash
cd ../frontend
vercel --prod
```
- Pilih project name (contoh: `mawxin21`)

#### 4. Set Frontend Environment Variables
Di Vercel Dashboard:
1. Masuk project frontend
2. Settings → Environment Variables
3. Tambahkan:
   ```
   REACT_APP_API_URL = https://mawxin21-api.vercel.app
   ```

#### 5. Redeploy Frontend
```bash
cd frontend
vercel --prod
# Ini akan rebuild dengan env variable baru
```

#### 6. Deploy Admin Panel
```bash
cd ../admin
vercel --prod
```
- Pilih project name (contoh: `mawxin21-admin`)

#### 7. Set Admin Environment Variables
```
REACT_APP_API_URL = https://mawxin21-api.vercel.app
```

#### 8. Redeploy Admin
```bash
cd admin
vercel --prod
```

---

## Testing

### Lokal
- Frontend: `http://localhost:3000`
- Admin: `http://localhost:3001`
- Backend: `http://localhost:5000`

### Vercel
- Frontend: `https://mawxin21.vercel.app`
- Admin: `https://mawxin21-admin.vercel.app`
- Backend API: `https://mawxin21-api.vercel.app`

---

## Features yang Sudah Ada

✅ User Registration dengan fields:
  - Username, Email, Password
  - Telepon, Bank Account, E-Wallet
  - Kode Referral Random

✅ User Login dengan JWT

✅ Dashboard (Protected Route)

✅ Deposit dengan Metode:
  - QRIS
  - Dana
  - GoPay
  - Pulsa

✅ Admin Panel
  - Dashboard
  - User Management
  - Game Management
  - Payment Management
  - Settings

---

## Berikutnya (TODO)

- [ ] Game Provider Integration
- [ ] Real Payment Gateway Integration
- [ ] KYC/AML Verification
- [ ] Live Games dengan WebSocket
- [ ] Bonus & Promotion System
- [ ] Analytics Dashboard
- [ ] Security Hardening

---

## Support

Untuk masalah deployment atau konfigurasi:
1. Cek di `VERCEL_DEPLOYMENT.md` untuk detail lebih lanjut
2. Lihat logs di Vercel Dashboard
3. Cek environment variables sudah benar

---

## Security Notes

⚠️ **JANGAN COMMIT `.env` file!**

✅ File sudah di-include di `.gitignore`

✅ Gunakan Environment Variables di Vercel untuk sensitive data

✅ Ubah `JWT_SECRET` dengan nilai yang kuat

---

Selamat! Situs sudah siap untuk development dan deployment! 🚀
