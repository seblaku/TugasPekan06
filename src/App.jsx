import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import RingkasanProduk from "./components/RingkasanProduk";
import FormTambahProduk from "./components/FormTambahProduk";
import DaftarProduk from "./components/DaftarProduk";

// Data awal produk
const dataAwal = [
  {
    id: 1,
    nama: "Kemeja Flanel Pria",
    kategori: "Fashion",
    harga: 189000,
    stok: 25,
    deskripsi: "Kemeja flanel lengan panjang bahan katun, nyaman dipakai harian.",
  },
  {
    id: 2,
    nama: "Sepatu Sneakers Putih",
    kategori: "Fashion",
    harga: 349000,
    stok: 18,
    deskripsi: "Sneakers putih polos dengan sol karet anti slip.",
  },
  {
    id: 3,
    nama: "Tas Ransel Laptop",
    kategori: "Aksesoris",
    harga: 275000,
    stok: 12,
    deskripsi: "Ransel muat laptop 15 inci dengan bahan tahan air.",
  },
  {
    id: 4,
    nama: "Botol Minum Stainless",
    kategori: "Perlengkapan Rumah",
    harga: 85000,
    stok: 40,
    deskripsi: "Botol 750 ml, menjaga minuman dingin hingga 12 jam.",
  },
  {
    id: 5,
    nama: "Headphone Bluetooth",
    kategori: "Elektronik",
    harga: 459000,
    stok: 9,
    deskripsi: "Headphone nirkabel dengan baterai tahan hingga 30 jam.",
  },
];

function App() {
  // State: daftar produk disimpan sebagai array
  const [produk, setProduk] = useState(dataAwal);

  // Menambah produk baru dengan id unik
  const tambahProduk = (produkBaru) => {
    setProduk([...produk, { id: Date.now(), ...produkBaru }]);
  };

  // Mengosongkan seluruh daftar (untuk demo teks "Belum ada data produk")
  const kosongkanDaftar = () => {
    setProduk([]);
  };

  return (
    <div className="container">
      <Header
        judul="Katalog Produk"
        deskripsi="Kelola daftar produk toko Anda dengan mudah."
      />

      <RingkasanProduk produk={produk} />

      <FormTambahProduk onTambah={tambahProduk} />

      <div className="bar-daftar">
        <h2>Daftar Produk</h2>
        <button className="btn-kosong" onClick={kosongkanDaftar}>
          Kosongkan Daftar
        </button>
      </div>

      <DaftarProduk produk={produk} />
    </div>
  );
}

export default App;