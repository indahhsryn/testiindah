import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../login.css';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      await api.post('/auth/register', { name, email, password });
      alert('Registrasi berhasil. Silakan login.');
      navigate('/login');
    } catch (err) {
      alert('Registrasi gagal.');
    }
  };

  return (
    <div className="auth-container">
      {/* Left Side */}
      <div className="auth-left">
        <h1>CREATE ACCOUNT</h1>
        <p>
          Daftarkan akun untuk mulai menggunakan aplikasi
          manajemen todo.
        </p>
      </div>

      {/* Right Side */}
      <div className="auth-right">
        <div className="auth-box">
          <h2>Daftar Akun</h2>

          <input
            placeholder="Nama Lengkap"
            value={name}
            onChange={e => setName(e.target.value)}
          />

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

          <button onClick={handleRegister}>
            REGISTER
          </button>

          <div className="auth-link">
            Sudah punya akun? <Link to="/login">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
