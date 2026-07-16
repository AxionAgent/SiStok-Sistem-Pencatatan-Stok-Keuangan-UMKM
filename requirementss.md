# Requirements — SiStok

## 1. Latar Belakang

UMKM mikro masih banyak yang mencatat stok barang dan arus kas secara manual (buku/Excel), sehingga rawan human error, keterlambatan restock, dan laporan keuangan yang tidak rapi.

## 2. Tujuan

Membangun aplikasi web sederhana yang membantu pelaku UMKM mencatat stok, transaksi, dan menghasilkan laporan keuangan secara otomatis.

## 3. Functional Requirements

| ID | Kebutuhan | Deskripsi |
|---|---|---|
| FR-01 | Manajemen Produk | Pengguna dapat menambah, mengubah, dan menghapus data produk (nama, kategori, stok, harga). |
| FR-02 | Input Transaksi | Pengguna dapat mencatat transaksi barang masuk, keluar, dan penjualan. |
| FR-03 | Update Stok Otomatis | Stok produk otomatis bertambah/berkurang setiap kali ada transaksi. |
| FR-04 | Notifikasi Stok Menipis | Sistem menampilkan peringatan saat stok produk berada di bawah batas minimum. |
| FR-05 | Dashboard Ringkasan | Sistem menampilkan ringkasan stok, total penjualan, pembelian, dan laba kotor. |
| FR-06 | Ekspor Laporan PDF | Pengguna dapat mengunduh laporan stok & transaksi dalam format PDF. |

## 4. Non-Functional Requirements

| ID | Kebutuhan | Deskripsi |
|---|---|---|
| NFR-01 | Usability | Antarmuka sederhana dan mudah dipakai oleh pengguna non-teknis. |
| NFR-02 | Performance | Respon sistem terhadap aksi pengguna (input transaksi, load dashboard) di bawah 2 detik. |
| NFR-03 | Portability | Dapat dijalankan secara lokal (development) tanpa setup server database yang rumit. |
| NFR-04 | Maintainability | Kode terstruktur modular (backend routes terpisah per entitas) agar mudah dikembangkan tim. |

## 5. Tech Stack

- **Frontend:** React (Vite)
- **Backend:** Node.js + Express
- **Database:** SQLite (development) — dapat diganti PostgreSQL/Firebase untuk produksi
- **Laporan PDF:** PDFKit

## 6. Tools Manajemen Proyek

- **GitHub** — version control, Issues untuk tracking task/bug, Projects (Kanban) untuk memantau progres tim.

## 7. Anggota Kelompok 6

| No | Nama | NIM |
|---|---|---|
| 1 | Rimawati | 240511184 |
| 2 | Tata Dita Istiqomah | 240511025 |
| 3 | Daffa Parsaulian Oloan | 240511084 |
| 4 | Kana Nurhana | 240511088 |
