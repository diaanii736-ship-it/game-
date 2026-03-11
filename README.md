# Mawxin21 iGaming Whitelabel Site

Proyek situs whitelabel iGaming bernama Mawxin21 dengan stack teknologi lengkap untuk operasi yang aman dan scalable.

## Struktur Proyek

```
mawxin21/
├── backend/          # Node.js Express API
├── frontend/         # React.js user interface
├── admin/           # React.js admin panel
└── shared/          # Shared utilities
```

## Tech Stack

### Backend
- **Framework**: Node.js + Express
- **Database**: PostgreSQL
- **Cache**: Redis
- **Real-time**: WebSocket (Socket.io)
- **Queue**: RabbitMQ
- **Authentication**: JWT + bcrypt

### Frontend
- **Framework**: React.js
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Routing**: React Router

### Admin Panel
- **Framework**: React.js
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Charts**: Recharts

## Setup Instructions

### Prerequisites
- Node.js (v16+)
- PostgreSQL
- Redis
- RabbitMQ
- npm or yarn

### 1. Clone Repository
```bash
git clone <repository-url>
cd mawxin21
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Buat file `.env` di folder backend:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=mawxin21_db
DB_USER=postgres
DB_PASSWORD=your_password
REDIS_HOST=localhost
REDIS_PORT=6379
RABBITMQ_URL=amqp://localhost
JWT_SECRET=your_jwt_secret
PORT=5000
FRONTEND_URL=http://localhost:3000
ADMIN_URL=http://localhost:3001
QRIS_URL=https://example.com/qris
```

### 3. Setup Database
```sql
CREATE DATABASE mawxin21_db;
```

Buat tabel users dan struktur lainnya dengan saat membangun schema (lihat `shared/database_schema.sql`).

### 4. Setup Frontend
```bash
cd ../frontend
npm install
```

### 5. Setup Admin Panel
```bash
cd ../admin
npm install
```

### 6. Start Services
```bash
# Terminal 1: Backend
cd backend
npm run dev

# Terminal 2: Frontend
cd frontend
npm start

# Terminal 3: Admin Panel
cd admin
npm start
```

### 7. Deposit/QRIS
Konfigurasi `backend/src/utils/depositConfig.js` untuk mengatur URL QRIS dan nomor Dana/Gopay/pulsa. Endpoint `POST /api/payments/deposit` menerima JSON `{ method: 'qris'|'dana'|'gopay'|'pulsa' }` dan merespons dengan detail yang memuat angka acak rendah untuk menyamarkan nomor sebenarnya.


## Features Implemented

### Authentication
- User registration dengan kode referral acak
- Login/logout melalui API
- Penyimpanan data kontak (telepon, bank, e-wallet)

### User Interface
- Homepage dengan ikon dan animasi
- Login dan register forms yang berfungsi
- User dashboard dan proteksi rute

### Admin Panel
- Dashboard dengan statistik
- User management (placeholder)
- Game management (placeholder)
- Payment management (placeholder)
- Settings (placeholder)

### Payment Gateway
- Endpoint deposit dengan pilihan qris/dana/gopay/pulsa dan randomisasi
- Konfigurasi manual di `depositConfig.js`

## Next Steps

1. **Database migrations**: gunakan tool seperti Sequelize atau Knex untuk migrasi schema
2. **Payment Gateway Integration**: sambungkan ke provider real
3. **Game Integration**: tambahkan game providers dan daftar game dinamis
4. **KYC/AML**: implementasi verifikasi identitas dan anti pencucian uang
5. **Security**: tambahkan rate limiting, WAF, dan audit
6. **Deployment**: setup AWS/GCP, CloudFlare CDN, dan CI/CD
7. **Licensing**: pastikan memiliki lisensi iGaming sesuai yurisdiksi

## Security Notes

- Gunakan HTTPS di production
- Hindari menampilkan nomor asli kepada pengguna
- Simpan rahasia dan kunci di environment variables

## License

Pastikan memiliki lisensi iGaming yang sesuai (Malta, Curacao, dll) sebelum deploy ke production.