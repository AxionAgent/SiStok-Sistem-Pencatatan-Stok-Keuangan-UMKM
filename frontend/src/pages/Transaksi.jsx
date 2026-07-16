import { useEffect, useState } from "react";
import api from "../api";

const emptyForm = { produk_id: "", jenis: "jual", jumlah: 1, harga_satuan: 0, keterangan: "" };

export default function Transaksi() {
  const [produkList, setProdukList] = useState([]);
  const [transaksi, setTransaksi] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [msg, setMsg] = useState(null);

  const load = () => {
    api.get("/produk").then((res) => setProdukList(res.data));
    api.get("/transaksi").then((res) => setTransaksi(res.data));
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f,
      [name]: name === "jumlah" || name === "harga_satuan" || name === "produk_id" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      await api.post("/transaksi", form);
      setForm(emptyForm);
      setMsg({ type: "success", text: "Transaksi berhasil dicatat!" });
      load();
    } catch (err) {
      setMsg({ type: "error", text: err.response?.data?.error || "Gagal mencatat transaksi" });
    }
  };

  return (
    <div>
      <div className="page-title">Input Transaksi</div>
      <div className="page-subtitle">Catat barang masuk, keluar, atau penjualan harian.</div>

      <div className="panel">
        <h3>Transaksi Baru</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label>Produk</label>
              <select name="produk_id" value={form.produk_id} onChange={handleChange} required>
                <option value="">-- Pilih produk --</option>
                {produkList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nama} (stok: {p.stok})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>Jenis Transaksi</label>
              <select name="jenis" value={form.jenis} onChange={handleChange}>
                <option value="jual">Penjualan</option>
                <option value="masuk">Barang Masuk (restock)</option>
                <option value="keluar">Barang Keluar (lainnya)</option>
              </select>
            </div>
            <div>
              <label>Jumlah</label>
              <input type="number" name="jumlah" value={form.jumlah} onChange={handleChange} min="1" required />
            </div>
            <div>
              <label>Harga Satuan (Rp)</label>
              <input type="number" name="harga_satuan" value={form.harga_satuan} onChange={handleChange} min="0" />
            </div>
            <div style={{ gridColumn: "1 / -1" }}>
              <label>Keterangan (opsional)</label>
              <input name="keterangan" value={form.keterangan} onChange={handleChange} />
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <button className="primary" type="submit">Catat Transaksi</button>
          </div>
          {msg && <div className={msg.type === "success" ? "msg-success" : "msg-error"}>{msg.text}</div>}
        </form>
      </div>

      <div className="panel">
        <h3>Riwayat Transaksi</h3>
        <table>
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Produk</th>
              <th>Jenis</th>
              <th>Jumlah</th>
              <th>Harga Satuan</th>
              <th>Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {transaksi.map((t) => (
              <tr key={t.id}>
                <td>{new Date(t.tanggal).toLocaleString("id-ID")}</td>
                <td>{t.nama_produk}</td>
                <td><span className={`badge ${t.jenis}`}>{t.jenis}</span></td>
                <td>{t.jumlah}</td>
                <td>Rp{t.harga_satuan.toLocaleString("id-ID")}</td>
                <td>{t.keterangan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
