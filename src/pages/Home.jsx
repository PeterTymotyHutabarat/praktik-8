import { useNavigate } from 'react-router-dom';

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h2>🏠 Welcome to Our Website</h2>
      <p>Ini adalah halaman home menggunakan React Router</p>

      <div className="cards">
        <div className="card">
          <h3>📖 About Us</h3>
          <p>Pelajari lebih lanjut tentang perusahaan kami</p>
          <button onClick={() => navigate('/about')}>Learn More</button>
        </div>
        <div className="card">
          <h3>🛍 Products</h3>
          <p>Jelajahi koleksi produk kami</p>
          <button onClick={() => navigate('/products')}>View Products</button>
        </div>
        <div className="card">
          <h3>📞 Contact</h3>
          <p>Hubungi kami untuk informasi lebih lanjut</p>
          <button onClick={() => navigate('/contact')}>Get in Touch</button>
        </div>
      </div>
    </div>
  );
}

export default Home;