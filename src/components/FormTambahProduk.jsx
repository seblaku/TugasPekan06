import { useState } from "react";

// Component FormTambahProduk: controlled component
function FormTambahProduk({ onTambah }) {
  // Setiap input disimpan di state (controlled component)
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("");
  const [harga, setHarga] = useState("");
  const [stok, setStok] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [pesanError, setPesanError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validasi sederhana: nama dan harga wajib diisi
    if (nama.trim() === "" || harga === "") {
      setPesanError("Nama dan harga wajib diisi.");
      return;
    }

    // Kirim data ke App.jsx lewat props onTambah
    onTambah({
      nama: nama.trim(),
      kategori: kategori.trim() || "Umum",
      harga: Number(harga),
      stok: Number(stok) || 0,
      deskripsi: deskripsi.trim(),
    });

    // Kosongkan form setelah submit
    setNama("");
    setKategori("");
    setHarga("");
    setStok("");
    setDeskripsi("");
    setPesanError("");
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h2>Tambah Produk</h2>

      <input
        type="text"
        placeholder="Nama produk"
        value={nama}
        onChange={(e) => setNama(e.target.value)}
      />
      <input
        type="text"
        placeholder="Kategori (contoh: Fashion)"
        value={kategori}
        onChange={(e) => setKategori(e.target.value)}
      />
      <input
        type="number"
        placeholder="Harga (Rp)"
        min="0"
        value={harga}
        onChange={(e) => setHarga(e.target.value)}
      />
      <input
        type="number"
        placeholder="Stok"
        min="0"
        value={stok}
        onChange={(e) => setStok(e.target.value)}
      />
      <textarea
        placeholder="Deskripsi singkat"
        value={deskripsi}
        onChange={(e) => setDeskripsi(e.target.value)}
      />

      {pesanError && <p className="error">{pesanError}</p>}

      <button type="submit">Tambah</button>
    </form>
  );
}

export default FormTambahProduk;