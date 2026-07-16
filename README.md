# SiStok — Sistem Pencatatan Stok & Keuangan UMKM

Tugas Mata Kuliah RPL — Kelompok 6

**Anggota:**
1. Rimawati — 240511184
2. Tata Dita Istiqomah — 240511025
3. Daffa Parsaulian Oloan — 240511084
4. Kana Nurhana — 240511088

## Deskripsi

SiStok adalah aplikasi web sederhana untuk membantu UMKM mikro mencatat stok barang masuk-keluar, penjualan harian, dan menghasilkan laporan keuangan secara otomatis.

## Fitur Utama

- 📦 **Input Transaksi** — catat barang masuk, keluar, dan penjualan
- 📊 **Dashboard Laporan** — ringkasan stok & keuangan real-time
- 🔔 **Notifikasi Stok Menipis** — peringatan otomatis saat stok di bawah batas minimum
- 📄 **Ekspor Laporan PDF** — unduh laporan transaksi & keuangan

## Tech Stack

| Bagian | Teknologi |
|---|---|
| Frontend | React (Vite) |
| Backend | Node.js + Express |
| Database | SQLite (via better-sqlite3) — mudah dijalankan lokal, tanpa setup server database |
| Laporan PDF | PDFKit |

> Catatan: di proposal awal disebut PostgreSQL/Firebase. Untuk development lokal & demo tugas, dipakai **SQLite** karena tidak perlu instalasi server database — cukup jalankan `npm install` lalu `npm run dev`. Untuk deployment produksi, tinggal ganti koneksi di `backend/db.js` ke PostgreSQL/Firebase.

## Struktur Folder

```
sistok/
├── backend/          # REST API (Express + SQLite)
│   ├── routes/
│   ├── db.js
│   └── server.js
└── frontend/         # React app (Vite)
    └── src/
        ├── pages/
        └── components/
```

## Cara Menjalankan

### 1. Backend

```bash
cd backend
npm install
npm run dev
```
Server berjalan di `http://localhost:4000`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```
Buka `http://localhost:5173` di browser.

## Cara Push ke GitHub

```bash
# di folder root sistok/
git init
git add .
git commit -m "Initial commit: setup SiStok project"
git branch -M main
git remote add origin https://github.com/USERNAME/sistok.git
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub kalian. Setelah repo dibuat:
1. Buka tab **Projects** di repo → buat board baru (Kanban) dengan kolom **To Do / In Progress / Done**
2. Buka tab **Issues** → buat issue untuk tiap fitur (Input Transaksi, Dashboard, Notifikasi Stok, Ekspor PDF) dan assign ke anggota tim
3. Setiap anggota kerja di branch masing-masing (`git checkout -b fitur/nama-fitur`) lalu buat Pull Request ke `main`

## Anggota & Pembagian Tugas (contoh)

| Nama | Tugas |
|---|---|
| Rimawati | Backend — API Produk & Transaksi |
| Tata Dita Istiqomah | Frontend — Dashboard & Notifikasi |
| Daffa Parsaulian Oloan | Backend — Laporan PDF & Database |
| Kana Nurhana | Frontend — Input Transaksi & UI |
