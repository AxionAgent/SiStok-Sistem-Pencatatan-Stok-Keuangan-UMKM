import { Router } from "express";
import db from "../db.js";

const router = Router();

// GET /api/produk - daftar semua produk (dengan flag stok menipis)
router.get("/", (req, res) => {
  const produk = db.prepare("SELECT * FROM produk ORDER BY nama ASC").all();
  const withFlag = produk.map((p) => ({
    ...p,
    stok_menipis: p.stok <= p.stok_minimum,
  }));
  res.json(withFlag);
});

// GET /api/produk/low-stock - hanya produk yang stoknya menipis
router.get("/low-stock", (req, res) => {
  const produk = db
    .prepare("SELECT * FROM produk WHERE stok <= stok_minimum ORDER BY stok ASC")
    .all();
  res.json(produk);
});

// POST /api/produk - tambah produk baru
router.post("/", (req, res) => {
  const { nama, kategori = "", stok = 0, stok_minimum = 5, harga_beli = 0, harga_jual = 0 } = req.body;
  if (!nama) return res.status(400).json({ error: "Nama produk wajib diisi" });

  const stmt = db.prepare(`
    INSERT INTO produk (nama, kategori, stok, stok_minimum, harga_beli, harga_jual)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(nama, kategori, stok, stok_minimum, harga_beli, harga_jual);
  const produk = db.prepare("SELECT * FROM produk WHERE id = ?").get(result.lastInsertRowid);
  res.status(201).json(produk);
});

// PUT /api/produk/:id - update produk
// DELETE /api/produk/:id - hapus produk
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const existing = db.prepare("SELECT * FROM produk WHERE id = ?").get(id);
  if (!existing) return res.status(404).json({ error: "Produk tidak ditemukan" });

  // Cek apakah produk masih punya transaksi
  const txCount = db.prepare("SELECT COUNT(*) AS c FROM transaksi WHERE produk_id = ?").get(id).c;
  if (txCount > 0) {
    return res.status(400).json({
      error: `Produk tidak bisa dihapus karena masih memiliki ${txCount} transaksi. Hapus transaksi terkait terlebih dahulu.`,
    });
  }

  db.prepare("DELETE FROM produk WHERE id = ?").run(id);
  res.json({ message: "Produk berhasil dihapus" });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const existing = db.prepare("SELECT * FROM produk WHERE id = ?").get(id);
  if (!existing) return res.status(404).json({ error: "Produk tidak ditemukan" });

  const {
    nama = existing.nama,
    kategori = existing.kategori,
    stok = existing.stok,
    stok_minimum = existing.stok_minimum,
    harga_beli = existing.harga_beli,
    harga_jual = existing.harga_jual,
  } = req.body;

  db.prepare(`
    UPDATE produk SET nama = ?, kategori = ?, stok = ?, stok_minimum = ?, harga_beli = ?, harga_jual = ?
    WHERE id = ?
  `).run(nama, kategori, stok, stok_minimum, harga_beli, harga_jual, id);

  const updated = db.prepare("SELECT * FROM produk WHERE id = ?").get(id);
  res.json(updated);
});

// DELETE /api/produk/:id
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  const existing = db.prepare("SELECT * FROM produk WHERE id = ?").get(id);
  if (!existing) return res.status(404).json({ error: "Produk tidak ditemukan" });

  db.prepare("DELETE FROM produk WHERE id = ?").run(id);
  res.json({ success: true });
});

export default router;
