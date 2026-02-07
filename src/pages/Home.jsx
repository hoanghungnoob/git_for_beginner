import { useNavigate } from 'react-router-dom';
import './../styles/css/Home.css';

export default function Home() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="home-container">
      <div className="home-content">
        <h1>Welcome to Home Page</h1>
        <p>You have successfully logged in!</p>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
    </div>
  );
}