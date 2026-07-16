import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1>SiStok</h1>
      <div className="tagline">Stok & Keuangan UMKM</div>
      <NavLink to="/" end>📊 Dashboard</NavLink>
      <NavLink to="/produk">📦 Produk & Stok</NavLink>
      <NavLink to="/transaksi">🧾 Input Transaksi</NavLink>
      <NavLink to="/laporan">📄 Laporan</NavLink>
    </nav>
  );
}
