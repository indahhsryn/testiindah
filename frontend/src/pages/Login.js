import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import '../login.css';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.access_token);
      navigate('/dashboard');
    } catch (err) {
      alert('Login gagal. Periksa email dan password.');
    }
  };

  return (
    <div className="auth-container">
      {/* Left Side */}
      <div className="auth-left">
        <h1>WELCOME BACK</h1>
        <p>
          Silakan login untuk mengakses sistem manajemen todo dan
          mengelola daftar tugas Anda.
        </p>
      </div>

      {/* Right Side */}
      <div className="auth-right">
        <div className="auth-box">
          <h2>Login Akun</h2>

          <input
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>
            LOGIN
          </button>

          <div className="auth-link">
            Belum punya akun? <Link to="/register">Daftar</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
