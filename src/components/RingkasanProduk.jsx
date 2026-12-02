// Component RingkasanProduk: menghitung ringkasan dari array produk
function RingkasanProduk({ produk }) {
  const jumlah = produk.length;
  const totalStok = produk.reduce((total, p) => total + Number(p.stok), 0);
  const rataHarga =
    jumlah === 0
      ? 0
      : Math.round(
          produk.reduce((total, p) => total + Number(p.harga), 0) / jumlah
        );

  return (
    <section className="ringkasan">
      <div className="ringkasan-item">
        <span>Jumlah Produk</span>
        <strong>{jumlah}</strong>
      </div>
      <div className="ringkasan-item">
        <span>Total Stok</span>
        <strong>{totalStok}</strong>
      </div>
      <div className="ringkasan-item">
        <span>Harga Rata-rata</span>
        <strong>Rp {rataHarga.toLocaleString("id-ID")}</strong>
      </div>
    </section>
  );
}

export default RingkasanProduk;