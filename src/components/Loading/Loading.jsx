import React from 'react';
import { useResume } from '../../context/ResumeContext';
import './Loading.css';

const Loading = () => {
  const { darkMode } = useResume();

  return (
    <div className={`loading-overlay ${darkMode ? 'dark' : ''}`}>
      <div className="loading-container">
        <div className="loading-spinner">
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
        </div>
        <p className="loading-text">Loading Resume Builder...</p>
      </div>
    </div>
  );
};

export default Loading;
