import { useEffect, useState } from "react";
import api from "../api";

const rupiah = (n) => `Rp${Number(n || 0).toLocaleString("id-ID")}`;

export default function Laporan() {
  const [ringkasan, setRingkasan] = useState(null);

  useEffect(() => {
    api.get("/laporan/ringkasan").then((res) => setRingkasan(res.data));
  }, []);

  const handleExport = () => {
    window.open("/api/laporan/pdf", "_blank");
  };

  return (
    <div>
      <div className="page-title">Laporan</div>
      <div className="page-subtitle">Ringkasan keuangan & unduh laporan lengkap dalam PDF.</div>

      <div className="panel">
        <h3>Ringkasan Keuangan</h3>
        {ringkasan && (
          <table>
            <tbody>
              <tr>
                <td>Total Penjualan</td>
                <td>{rupiah(ringkasan.total_penjualan)}</td>
              </tr>
              <tr>
                <td>Total Pembelian (restock)</td>
                <td>{rupiah(ringkasan.total_pembelian)}</td>
              </tr>
              <tr>
                <td><strong>Laba Kotor</strong></td>
                <td><strong>{rupiah(ringkasan.laba_kotor)}</strong></td>
              </tr>
              <tr>
                <td>Nilai Stok Saat Ini (modal)</td>
                <td>{rupiah(ringkasan.nilai_stok)}</td>
              </tr>
            </tbody>
          </table>
        )}
      </div>

      <div className="panel">
        <h3>Ekspor Laporan</h3>
        <p style={{ color: "#6b6473" }}>
          Unduh laporan stok & riwayat transaksi (50 terbaru) dalam format PDF, untuk arsip atau evaluasi bulanan.
        </p>
        <button className="primary" onClick={handleExport}>📄 Unduh Laporan PDF</button>
      </div>
    </div>
  );
}
