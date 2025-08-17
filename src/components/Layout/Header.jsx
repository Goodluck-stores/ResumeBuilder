import React from 'react';
import { useResume } from '../../context/ResumeContext';
import { useAuth } from '../../context/AuthContext';
import AuthButtons from '../Auth/AuthButtons';
import './Header.css';

const Header = () => {
  const { darkMode, setDarkMode, resetResume } = useResume();
  const { isAuthenticated } = useAuth();

  return (
    <header className="header">
      <div className="header-content">
        <h1 className="logo">Resume Builder</h1>
        <div className="header-actions">
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          {isAuthenticated && (
            <button 
              className="reset-btn"
              onClick={resetResume}
              aria-label="Reset resume"
            >
              Reset
            </button>
          )}
          <AuthButtons />
        </div>
      </div>
    </header>
  );
};

export default Header;
