import React from 'react';
import '../styles/Pages.css';

function Home() {
  return (
    <div className="page home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to ModernHub</h1>
          <p>Discover a modern approach to web design and development</p>
          <button className="cta-button">Get Started</button>
        </div>
        <div className="hero-image">
          <img 
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop" 
            alt="Modern workspace" 
          />
        </div>
      </section>

      <section className="features">
        <h2>Our Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Innovative Design</h3>
            <p>Modern and sleek designs that capture attention and engage users with contemporary aesthetics.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Lightning Fast</h3>
            <p>Optimized performance ensures your website loads quickly and runs smoothly on all devices.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure</h3>
            <p>Built with security best practices to keep your data and your visitors' information safe.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Responsive</h3>
            <p>Perfect on desktop, tablet, or mobile. Your site adapts beautifully to any screen size.</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Ready to Transform Your Online Presence?</h2>
        <p>Join thousands of satisfied users who've elevated their web experience</p>
        <button className="cta-button primary">Start Your Journey</button>
      </section>
    </div>
  );
}

export default Home;
