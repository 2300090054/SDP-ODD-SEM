import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post(`${import.meta.env.VITE_BACKEND_URL}/users/login`, formData)
      .then(res => {
        localStorage.setItem('userId', res.data.id);
        localStorage.setItem('userRole', res.data.role);
        if (res.data.role === 'ADMIN') {
          navigate('/admin/dashboard');
        } else if (res.data.role === 'DONOR') {
          navigate('/donor/dashboard');
        }
      })
      .catch(() => alert('Invalid credentials'));
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>
      <form onSubmit={handleSubmit} className="p-4 border rounded bg-light" style={{ maxWidth: '400px', margin: 'auto' }}>
        <div className="mb-3">
          <label>Email</label>
          <input type="email" className="form-control" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input type="password" className="form-control" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required />
        </div>
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
};

export default Login;