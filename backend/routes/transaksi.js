import { Router } from "express";
import db from "../db.js";

const router = Router();

// GET /api/transaksi - daftar transaksi (join dengan nama produk)
router.get("/", (req, res) => {
  const rows = db
    .prepare(
      `SELECT t.*, p.nama AS nama_produk
       FROM transaksi t
       JOIN produk p ON p.id = t.produk_id
       ORDER BY t.tanggal DESC, t.id DESC`
    )
    .all();
  res.json(rows);
});

// POST /api/transaksi - catat transaksi baru & update stok produk otomatis
router.post("/", (req, res) => {
  const { produk_id, jenis, jumlah, harga_satuan = 0, keterangan = "" } = req.body;

  if (!produk_id || !jenis || !jumlah) {
    return res.status(400).json({ error: "produk_id, jenis, dan jumlah wajib diisi" });
  }
  if (!["masuk", "keluar", "jual"].includes(jenis)) {
    return res.status(400).json({ error: "jenis harus salah satu dari: masuk, keluar, jual" });
  }

  const produk = db.prepare("SELECT * FROM produk WHERE id = ?").get(produk_id);
  if (!produk) return res.status(404).json({ error: "Produk tidak ditemukan" });

  const insertTx = db.prepare(`
    INSERT INTO transaksi (produk_id, jenis, jumlah, harga_satuan, keterangan)
    VALUES (?, ?, ?, ?, ?)
  `);

  const updateStok = db.prepare("UPDATE produk SET stok = ? WHERE id = ?");

  const runTransaction = db.transaction(() => {
    // Baca ulang stok dalam transaksi (cegah race condition)
    const current = db.prepare("SELECT stok FROM produk WHERE id = ?").get(produk_id);
    if ((jenis === "keluar" || jenis === "jual") && current.stok < jumlah) {
      throw new Error(`Stok tidak mencukupi. Stok saat ini: ${current.stok}`);
    }

    const stokBaru = jenis === "masuk" ? current.stok + jumlah : current.stok - jumlah;
    const result = insertTx.run(produk_id, jenis, jumlah, harga_satuan, keterangan);
    updateStok.run(stokBaru, produk_id);
    return result.lastInsertRowid;
  });

  try {
    const newId = runTransaction();
    const created = db
      .prepare(
        `SELECT t.*, p.nama AS nama_produk FROM transaksi t JOIN produk p ON p.id = t.produk_id WHERE t.id = ?`
      )
      .get(newId);

    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;