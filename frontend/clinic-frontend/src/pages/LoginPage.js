import React, { useState } from 'react';
import { loginUser } from '../api/api';
import { useNavigate } from 'react-router-dom';
import '../css/LoginPage.css'; // Import CSS file

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ email, password });
      localStorage.setItem('token', res.data.access);
      localStorage.setItem('refresh', res.data.refresh);
      navigate('/doctors');
    } catch (err) {
      alert('Login failed');
    }
  };

  return (
    <div className="login-page">
      <div className="login-overlay">
        <form className="login-form" onSubmit={handleLogin}>
          <h2>Login</h2>
          <input 
            value={email} 
            onChange={(e)=>setEmail(e.target.value)} 
            placeholder="Email"
            required
          />
          <input 
            type="password" 
            value={password} 
            onChange={(e)=>setPassword(e.target.value)} 
            placeholder="Password"
            required
          />
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}
