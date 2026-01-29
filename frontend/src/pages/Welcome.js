import { Link } from 'react-router-dom';
import '../welcome.css';

function Welcome() {
  return (
    <div className="welcome-container">
      {/* Navbar */}
      <div className="navbar">
        <div className="logo">yourlogo</div>
        <div>
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Services</a>
          <a href="#">Contact</a>

          {/* LOGIN BUTTON (pojok kanan) */}
          <Link to="/login" className="login-btn">
            Login
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <div className="hero">
        <div className="hero-text">
          <h1>Welcome</h1>
          <p><strong>How can we help you?</strong></p>
          <p>
            Manage your todos and monitor your activity easily.
          </p>

        <div className="hero-buttons">
            <button className="btn-primary">Download</button>
            <Link to="/login">
              <button className="btn-outline">Take a Tour</button>
            </Link>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-box">
            Illustration Area
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;

 

