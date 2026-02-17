import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  const features = [
    { 
      title: "Modular Code", 
      desc: "Component-based architecture that makes scaling your app effortless.",
      icon: "⚡" 
    },
    { 
      title: "Smart State", 
      desc: "Efficient data handling using the latest React Hooks and Context API.",
      icon: "🧠" 
    },
    { 
      title: "API Ready", 
      desc: "Pre-configured Axios integration for seamless backend connectivity.",
      icon: "🌐" 
    }
  ];

  return (
    <div className="home-wrapper">
      {/* Hero Section */}
      <header className="hero">
        <div className="container">
          <span className="badge">v2.0 Now Live</span>
          <h1>Streamline Your Workflow with <span className="brand-text">BytesBizz</span></h1>
          <p>
            The ultimate starter kit for React developers. Build, deploy, and scale 
            dynamic applications with our production-ready architecture.
          </p>
          <div className="hero-btns">
            <Link to="/dashboard" className="btn-primary">Get Started Free</Link>
            <Link to="/about" className="btn-secondary">View Documentation</Link>
          </div>
        </div>
      </header>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-head">
            <h2>Everything you need to succeed</h2>
            <p>Focus on your logic, we'll handle the UI foundation.</p>
          </div>
          
          <div className="feature-grid">
            {features.map((f, i) => (
              <div key={i} className="card">
                <div className="card-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to transform your development?</h2>
            <p>Join over 500+ developers using the BytesBizz framework today.</p>
            <Link to="/login" className="btn-white">Join Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;