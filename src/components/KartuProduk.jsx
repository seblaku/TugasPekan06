// Component KartuProduk: menampilkan satu produk dari props
function KartuProduk({ nama, kategori, harga, stok, deskripsi }) {
  // Format angka menjadi Rupiah, contoh: Rp 189.000
  const hargaRupiah = "Rp " + Number(harga).toLocaleString("id-ID");

  return (
    <div className="kartu">
      <span className="kategori">{kategori}</span>
      <h3>{nama}</h3>
      <p className="deskripsi">{deskripsi}</p>
      <p className="harga">{hargaRupiah}</p>
      <p className="stok">Stok: {stok}</p>
    </div>
  );
}

export default KartuProduk;