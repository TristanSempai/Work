import React from 'react';
import '../styles/Pages.css';

function About() {
  return (
    <div className="page about-page">
      <section className="about-hero">
        <h1>About ModernHub</h1>
        <p>Learn more about our mission and vision</p>
      </section>

      <section className="about-content">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            ModernHub was founded with a simple mission: to help businesses and individuals create 
            beautiful, modern web experiences. We believe that great design and functionality should 
            go hand in hand, creating websites that not only look amazing but also deliver results.
          </p>
          <p>
            With over a decade of combined experience in web development and design, our team brings 
            expertise, creativity, and passion to every project. We're committed to staying at the 
            forefront of web technology and design trends.
          </p>
        </div>
        <div className="about-image">
          <img 
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop" 
            alt="Team collaboration" 
          />
        </div>
      </section>

      <section className="values">
        <h2>Our Values</h2>
        <div className="values-grid">
          <div className="value-card">
            <h3>🎯 Excellence</h3>
            <p>We strive for excellence in every aspect of our work, delivering quality solutions that exceed expectations.</p>
          </div>
          <div className="value-card">
            <h3>🤝 Collaboration</h3>
            <p>We believe in working closely with our clients to understand their needs and deliver tailor-made solutions.</p>
          </div>
          <div className="value-card">
            <h3>🚀 Innovation</h3>
            <p>We embrace new technologies and constantly push boundaries to create innovative digital solutions.</p>
          </div>
          <div className="value-card">
            <h3>💚 Integrity</h3>
            <p>Transparency and honesty are at the core of our business relationships and practices.</p>
          </div>
        </div>
      </section>

      <section className="team-preview">
        <h2>Our Team</h2>
        <div className="team-members">
          <div className="team-member">
            <img 
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop" 
              alt="Team member" 
            />
            <h3>Alex Johnson</h3>
            <p>Lead Designer</p>
          </div>
          <div className="team-member">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop" 
              alt="Team member" 
            />
            <h3>Sarah Smith</h3>
            <p>Full Stack Developer</p>
          </div>
          <div className="team-member">
            <img 
              src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop" 
              alt="Team member" 
            />
            <h3>Michael Brown</h3>
            <p>Project Manager</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
