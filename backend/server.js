import express from "express";
import cors from "cors";
import produkRoutes from "./routes/produk.js";
import transaksiRoutes from "./routes/transaksi.js";
import laporanRoutes from "./routes/laporan.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "SiStok API berjalan 🚀" });
});

app.use("/api/produk", produkRoutes);
app.use("/api/transaksi", transaksiRoutes);
app.use("/api/laporan", laporanRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Endpoint tidak ditemukan" });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ error: "Terjadi kesalahan server. Silakan coba lagi." });
});

app.listen(PORT, () => {
  console.log(`✅ SiStok backend berjalan di http://localhost:${PORT}`);
});
