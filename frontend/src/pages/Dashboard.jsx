import { useEffect, useState } from "react";
import api from "../api";
import StatCard from "../components/StatCard";

const rupiah = (n) => `Rp${Number(n || 0).toLocaleString("id-ID")}`;

export default function Dashboard() {
  const [ringkasan, setRingkasan] = useState(null);
  const [lowStock, setLowStock] = useState([]);

  useEffect(() => {
    api.get("/laporan/ringkasan").then((res) => setRingkasan(res.data));
    api.get("/produk/low-stock").then((res) => setLowStock(res.data));
  }, []);

  return (
    <div>
      <div className="page-title">Dashboard</div>
      <div className="page-subtitle">Ringkasan stok & keuangan usaha kamu, real-time.</div>

      {lowStock.length > 0 && (
        <div className="alert">
          ⚠ {lowStock.length} produk stoknya menipis: {lowStock.map((p) => p.nama).join(", ")}
        </div>
      )}

      {ringkasan && (
        <div className="stat-grid">
          <StatCard label="Total Produk" value={ringkasan.total_produk} />
          <StatCard label="Stok Menipis" value={ringkasan.stok_menipis} color="red" />
          <StatCard label="Nilai Stok (modal)" value={rupiah(ringkasan.nilai_stok)} color="blue" />
          <StatCard label="Total Penjualan" value={rupiah(ringkasan.total_penjualan)} />
          <StatCard label="Total Pembelian" value={rupiah(ringkasan.total_pembelian)} color="blue" />
          <StatCard label="Laba Kotor" value={rupiah(ringkasan.laba_kotor)} color="red" />
        </div>
      )}

      <div className="panel">
        <h3>Produk Stok Menipis</h3>
        {lowStock.length === 0 ? (
          <p style={{ color: "#6b6473" }}>Semua stok aman 👍</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Produk</th>
                <th>Stok Saat Ini</th>
                <th>Stok Minimum</th>
              </tr>
            </thead>
            <tbody>
              {lowStock.map((p) => (
                <tr key={p.id}>
                  <td>{p.nama}</td>
                  <td>{p.stok}</td>
                  <td>{p.stok_minimum}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
