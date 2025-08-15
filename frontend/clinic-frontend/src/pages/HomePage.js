import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/HomePage.css'
export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1>Clinic Management System</h1>
      <p>Welcome! Manage doctors, appointments, and more.</p>
      <button 
        onClick={() => navigate('/login')} 
        className="home-button"
      >
        Login
      </button>
    </div>
  );
}
