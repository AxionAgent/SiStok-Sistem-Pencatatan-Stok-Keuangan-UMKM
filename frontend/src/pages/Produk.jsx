import { useEffect, useState } from "react";
import api from "../api";

const emptyForm = { nama: "", kategori: "", stok: 0, stok_minimum: 5, harga_beli: 0, harga_jual: 0 };

export default function Produk() {
  const [produk, setProduk] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [msg, setMsg] = useState(null);

  const load = () => api.get("/produk").then((res) => setProduk(res.data));

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: name === "nama" || name === "kategori" ? value : Number(value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg(null);
    try {
      await api.post("/produk", form);
      setForm(emptyForm);
      setMsg({ type: "success", text: "Produk berhasil ditambahkan!" });
      load();
    } catch (err) {
      setMsg({ type: "error", text: err.response?.data?.error || "Gagal menambahkan produk" });
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Hapus produk ini?")) return;
    await api.delete(`/produk/${id}`);
    load();
  };

  return (
    <div>
      <div className="page-title">Produk & Stok</div>
      <div className="page-subtitle">Kelola daftar produk dan pantau jumlah stok.</div>

      <div className="panel">
        <h3>Tambah Produk Baru</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div>
              <label>Nama Produk</label>
              <input name="nama" value={form.nama} onChange={handleChange} required />
            </div>
            <div>
              <label>Kategori</label>
              <input name="kategori" value={form.kategori} onChange={handleChange} />
            </div>
            <div>
              <label>Stok Awal</label>
              <input type="number" name="stok" value={form.stok} onChange={handleChange} min="0" />
            </div>
            <div>
              <label>Stok Minimum</label>
              <input type="number" name="stok_minimum" value={form.stok_minimum} onChange={handleChange} min="0" />
            </div>
            <div>
              <label>Harga Beli</label>
              <input type="number" name="harga_beli" value={form.harga_beli} onChange={handleChange} min="0" />
            </div>
            <div>
              <label>Harga Jual</label>
              <input type="number" name="harga_jual" value={form.harga_jual} onChange={handleChange} min="0" />
            </div>
          </div>
          <div style={{ marginTop: 14 }}>
            <button className="primary" type="submit">Simpan Produk</button>
          </div>
          {msg && <div className={msg.type === "success" ? "msg-success" : "msg-error"}>{msg.text}</div>}
        </form>
      </div>

      <div className="panel">
        <h3>Daftar Produk</h3>
        <table>
          <thead>
            <tr>
              <th>Nama</th>
              <th>Kategori</th>
              <th>Stok</th>
              <th>Status</th>
              <th>Harga Jual</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {produk.map((p) => (
              <tr key={p.id}>
                <td>{p.nama}</td>
                <td>{p.kategori}</td>
                <td>{p.stok}</td>
                <td>
                  <span className={`badge ${p.stok_menipis ? "low" : "ok"}`}>
                    {p.stok_menipis ? "Menipis" : "Aman"}
                  </span>
                </td>
                <td>Rp{p.harga_jual.toLocaleString("id-ID")}</td>
                <td>
                  <button className="secondary" onClick={() => handleDelete(p.id)}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
