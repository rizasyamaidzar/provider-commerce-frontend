# E-commerce Pulse

Frontend React untuk simulasi pembelian paket data, top up saldo, riwayat transaksi, dan panel admin CRUD paket.

## Fitur

- Login dengan role `Customer` dan `Admin`
- Beranda customer dengan rekomendasi paket
- Pembelian paket dengan pembayaran via saldo
- Top up saldo dengan metode `QRIS` dan `Transfer Bank`
- Riwayat transaksi model inbox
- Profil user
- Admin CRUD paket langsung ke `json-server`

## Tech Stack

- React
- Material UI
- React Router
- Axios
- json-server

## Prasyarat

- Node.js 18+ disarankan
- npm

## Install

```bash
npm install
```

## Konfigurasi Environment

Project ini memakai variable:

```env
REACT_APP_API_BASE_URL=
```

File yang tersedia:

- `.env` untuk environment aktif lokal
- `.env.example` sebagai contoh

## Menjalankan Dengan Backend Railway

Jika ingin memakai backend yang sudah di-deploy:

1. Isi file `.env`

```env
REACT_APP_API_BASE_URL=https://provider-commerce-backend-production.up.railway.app
```

2. Jalankan frontend

```bash
npm start
```

3. Buka:

```text
http://localhost:3000
```

## Menjalankan Dengan json-server Lokal

Jika ingin pakai database lokal dari `db.json`, gunakan opsi ini.

1. Ubah `.env` menjadi:

```env
REACT_APP_API_BASE_URL=http://localhost:3001
```

2. Jalankan `json-server`

```bash
npx json-server --watch db.json --port 3001
```

3. Di terminal lain, jalankan frontend

```bash
npm start
```

4. Buka:

```text
http://localhost:3000
```

Catatan:

- Frontend berjalan di `3000`
- `json-server` lokal sebaiknya di `3001` agar tidak bentrok
- Jika Anda ingin memakai file database lain, ganti `db.json` dengan nama file yang diinginkan, misalnya:

```bash
npx json-server --watch db-1774684220830.json --port 3001
```

## Akun Demo

### Customer

```text
Email: john@example.com
Password: password123

Email: jane@example.com
Password: password123
```

### Admin

```text
Email: admin@example.com
Password: admin123
```

## Scripts

### Menjalankan frontend

```bash
npm start
```

### Build production

```bash
npm run build
```

### Test

```bash
npm test
```

## Struktur API yang Dipakai

Frontend mengakses resource berikut:

- `/users`
- `/packages`
- `/transactions`
- `/topups`

Contoh schema `packages`:

```json
{
  "id": 1,
  "name": "1GB Package",
  "price": 10,
  "data_amount": 1,
  "type": "internet",
  "is_combo": true
}
```

## Deploy Frontend

Untuk deploy ke Vercel:

1. Set environment variable:

```env
REACT_APP_API_BASE_URL=https://provider-commerce-backend-production.up.railway.app
```

2. Jalankan build atau deploy dari repository

```bash
npm run build
```

3. Pastikan backend sudah aktif dan mengizinkan request dari frontend

## Catatan

- Halaman root `/` adalah halaman login
- Customer akan diarahkan ke `/beranda`
- Admin akan diarahkan ke `/admin`
- Jika mengganti backend URL, cukup ubah `REACT_APP_API_BASE_URL` tanpa perlu edit file komponen satu per satu
