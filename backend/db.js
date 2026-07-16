import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database(path.join(__dirname, "sistok.db"));

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS produk (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    kategori TEXT DEFAULT '',
    stok INTEGER NOT NULL DEFAULT 0,
    stok_minimum INTEGER NOT NULL DEFAULT 5,
    harga_beli INTEGER NOT NULL DEFAULT 0,
    harga_jual INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS transaksi (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    produk_id INTEGER NOT NULL,
    jenis TEXT NOT NULL CHECK (jenis IN ('masuk', 'keluar', 'jual')),
    jumlah INTEGER NOT NULL,
    harga_satuan INTEGER NOT NULL DEFAULT 0,
    keterangan TEXT DEFAULT '',
    tanggal TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (produk_id) REFERENCES produk(id)
  );
`);

// Seed contoh data jika tabel produk masih kosong (memudahkan demo/testing)
const count = db.prepare("SELECT COUNT(*) AS c FROM produk").get();
if (count.c === 0) {
  const insert = db.prepare(`
    INSERT INTO produk (nama, kategori, stok, stok_minimum, harga_beli, harga_jual)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  insert.run("Beras 5kg", "Sembako", 20, 5, 60000, 68000);
  insert.run("Minyak Goreng 1L", "Sembako", 8, 10, 15000, 18000);
  insert.run("Gula Pasir 1kg", "Sembako", 15, 5, 12000, 14000);
  insert.run("Telur Ayam (kg)", "Sembako", 3, 5, 26000, 30000);
}

export default db;
