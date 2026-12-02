import KartuProduk from "./KartuProduk";

// Component DaftarProduk: menerima array produk lewat props
function DaftarProduk({ produk }) {
  // Conditional rendering: tampilkan teks jika daftar kosong
  if (produk.length === 0) {
    return <p className="kosong">Belum ada data produk</p>;
  }

  return (
    <div className="grid">
      {/* Render list dengan .map() dan key unik (id) */}
      {produk.map((item) => (
        <KartuProduk
          key={item.id}
          nama={item.nama}
          kategori={item.kategori}
          harga={item.harga}
          stok={item.stok}
          deskripsi={item.deskripsi}
        />
      ))}
    </div>
  );
}

export default DaftarProduk;