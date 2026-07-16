import { Router } from "express";
import PDFDocument from "pdfkit";
import db from "../db.js";

const router = Router();

// GET /api/laporan/ringkasan - data ringkasan untuk dashboard
router.get("/ringkasan", (req, res) => {
  const totalProduk = db.prepare("SELECT COUNT(*) AS c FROM produk").get().c;
  const stokMenipis = db.prepare("SELECT COUNT(*) AS c FROM produk WHERE stok <= stok_minimum").get().c;
  const nilaiStok = db.prepare("SELECT COALESCE(SUM(stok * harga_beli), 0) AS v FROM produk").get().v;

  const pemasukan = db
    .prepare(`SELECT COALESCE(SUM(jumlah * harga_satuan), 0) AS v FROM transaksi WHERE jenis = 'jual'`)
    .get().v;
  const pengeluaran = db
    .prepare(`SELECT COALESCE(SUM(jumlah * harga_satuan), 0) AS v FROM transaksi WHERE jenis = 'masuk'`)
    .get().v;

  res.json({
    total_produk: totalProduk,
    stok_menipis: stokMenipis,
    nilai_stok: nilaiStok,
    total_penjualan: pemasukan,
    total_pembelian: pengeluaran,
    laba_kotor: pemasukan - pengeluaran,
  });
});

// GET /api/laporan/pdf - unduh laporan stok & transaksi dalam PDF
router.get("/pdf", (req, res) => {
  try {
    const produk = db.prepare("SELECT * FROM produk ORDER BY nama ASC").all();
    const transaksi = db
      .prepare(
        `SELECT t.*, p.nama AS nama_produk FROM transaksi t JOIN produk p ON p.id = t.produk_id
         ORDER BY t.tanggal DESC LIMIT 50`
      )
      .all();

    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=laporan-sistok.pdf");

    const doc = new PDFDocument({ margin: 40 });
    doc.pipe(res);

    doc.fontSize(20).fillColor("#1E3A8A").text("Laporan SiStok", { align: "center" });
    doc.moveDown(0.3);
    doc
      .fontSize(10)
      .fillColor("#666")
      .text(`Dicetak: ${new Date().toLocaleString("id-ID")}`, { align: "center" });
    doc.moveDown(1.5);

    // Ringkasan Stok
    doc.fontSize(14).fillColor("#E91E8C").text("Ringkasan Stok Produk");
    doc.moveDown(0.5);
    produk.forEach((p) => {
      const flag = p.stok <= p.stok_minimum ? "  ⚠ STOK MENIPIS" : "";
      doc
        .fontSize(10)
        .fillColor("#222")
        .text(`${p.nama} — Stok: ${p.stok} (min ${p.stok_minimum})${flag}`);
    });

    doc.moveDown(1.5);

    // Riwayat Transaksi
    doc.fontSize(14).fillColor("#D62839").text("Riwayat Transaksi Terbaru");
    doc.moveDown(0.5);
    transaksi.forEach((t) => {
      const tgl = new Date(t.tanggal).toLocaleDateString("id-ID");
      doc
        .fontSize(9)
        .fillColor("#222")
        .text(
          `${tgl} | ${t.nama_produk} | ${t.jenis.toUpperCase()} | Jumlah: ${t.jumlah} | Rp${t.harga_satuan.toLocaleString(
            "id-ID"
          )}/unit`
        );
    });

    doc.end();
  } catch (err) {
    console.error("Gagal generate PDF:", err);
    res.status(500).json({ error: "Gagal membuat laporan PDF. Silakan coba lagi." });
  }
});

export default router;
