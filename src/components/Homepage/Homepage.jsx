import React from 'react';
import { useResume } from '../../context/ResumeContext';
import './Homepage.css';

const Homepage = ({ onStartBuilding }) => {
  const { darkMode } = useResume();

  return (
    <div className="homepage">
      <div className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Build Your <span className="highlight">Professional</span> Resume
          </h1>
          <p className="hero-subtitle">
            Create a stunning, ATS-friendly resume in minutes with our intuitive builder
          </p>
          <div className="hero-buttons">
            <button className="cta-button primary" onClick={onStartBuilding}>
              Start Building Now
            </button>
            <button className="cta-button secondary">
              View Templates
            </button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="resume-preview-card">
            <div className="preview-header">
              <div className="preview-avatar"></div>
              <div className="preview-info">
                <div className="preview-name"></div>
                <div className="preview-title"></div>
              </div>
            </div>
            <div className="preview-section">
              <div className="preview-line"></div>
              <div className="preview-line short"></div>
              <div className="preview-line medium"></div>
            </div>
          </div>
        </div>
      </div>

      <div className="features-section">
        <h2 className="section-title">Why Choose Our Resume Builder?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎨</div>
            <h3>Modern Templates</h3>
            <p>Choose from professionally designed templates that stand out</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Easy to Use</h3>
            <p>Intuitive interface that makes resume building a breeze</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Responsive Design</h3>
            <p>Your resume looks perfect on all devices and formats</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Privacy First</h3>
            <p>All your data stays in your browser - no servers involved</p>
          </div>
        </div>
      </div>

      <div className="templates-section">
        <h2 className="section-title">Choose Your Style</h2>
        <div className="templates-grid">
          <div className="template-option">
            <div className="template-preview modern-preview">
              <div className="template-header modern"></div>
              <div className="template-content">
                <div className="template-line"></div>
                <div className="template-line short"></div>
              </div>
            </div>
            <h3>Modern</h3>
            <p>Clean and contemporary design</p>
          </div>
          <div className="template-option">
            <div className="template-preview classic-preview">
              <div className="template-header classic"></div>
              <div className="template-content">
                <div className="template-line"></div>
                <div className="template-line short"></div>
              </div>
            </div>
            <h3>Classic</h3>
            <p>Timeless and professional</p>
          </div>
        </div>
      </div>

      <div className="cta-section">
        <h2>Ready to Create Your Perfect Resume?</h2>
        <p>Join thousands of professionals who have landed their dream jobs</p>
        <button className="cta-button primary large" onClick={onStartBuilding}>
          Get Started Now - It's Free!
        </button>
      </div>
    </div>
  );
};

export default Homepage;
