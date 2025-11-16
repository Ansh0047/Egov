import React from 'react';

const Home = ({ user }) => {
  return (
    <div className="home">
      <div className="hero">
        <h1>Welcome to E-Government Portal</h1>
        <p>Apply for government services online</p>
        {!user ? (
          <div className="hero-buttons">
            <a href="/login" className="btn btn-primary">Login</a>
            <a href="/register" className="btn btn-secondary">Register</a>
          </div>
        ) : (
          <div className="hero-buttons">
            <a href="/create-request" className="btn btn-primary">Create New Request</a>
            <a href="/my-requests" className="btn btn-secondary">View My Requests</a>
          </div>
        )}
      </div>

      <div className="services">
        <h2>Available Services</h2>
        <div className="services-grid">
          <div className="service-card">
            <h3>📋 Passport</h3>
            <p>Apply for passport services</p>
          </div>
          <div className="service-card">
            <h3>🚗 License</h3>
            <p>Apply for driving license</p>
          </div>
          <div className="service-card">
            <h3>📜 Certificate</h3>
            <p>Request certificates</p>
          </div>
          <div className="service-card">
            <h3>🏠 Property</h3>
            <p>Property registration</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
