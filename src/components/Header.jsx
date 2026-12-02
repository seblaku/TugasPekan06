// Component Header: menerima props judul dan deskripsi
function Header({ judul, deskripsi }) {
  return (
    <header className="header">
      <h1>{judul}</h1>
      <p>{deskripsi}</p>
    </header>
  );
}

export default Header;