import { useNavigate } from 'react-router-dom';
import './HomePage.css';

function HomePage() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <h2>Ticketing Tool</h2>
        <button onClick={handleLogout}>Logout</button>
      </nav>

      <main className="home-content">
        <h1>Welcome </h1>
        <p>Site to manage and track your support tickets.</p>
      </main>
    </div>
  );
}

export default HomePage;