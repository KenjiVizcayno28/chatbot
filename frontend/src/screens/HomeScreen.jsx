import React from 'react';
import { Link } from 'react-router-dom';
import './HomeScreen.css';

function HomeScreen() {
  return (
    <div className="home-screen">
      <div className="home-content">
        <h1>Welcome to the Learning Platform</h1>
        <p>Your comprehensive programming education companion</p>
        <div className="home-features">
          <Link to="/chat" className="feature-card">
            <h2>💬 AI Tutor</h2>
            <p>Get instant help with Python, Django, JavaScript, and React</p>
            <span className="feature-link">Start Learning →</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default HomeScreen;
