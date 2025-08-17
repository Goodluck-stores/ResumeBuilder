import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import './Sidebar.css';

const Sidebar = ({ activeSection, onSectionChange }) => {
  const { darkMode } = useResume();
  const [isCollapsed, setIsCollapsed] = useState(false);

  const sections = [
    { id: 'personal', label: 'Personal Details', icon: '👤' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'experience', label: 'Work Experience', icon: '💼' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'certifications', label: 'Certifications', icon: '🏆' }
  ];

  return (
    <div className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${darkMode ? 'dark' : ''}`}>
      <button 
        className="sidebar-toggle"
        onClick={() => setIsCollapsed(!isCollapsed)}
        aria-label="Toggle sidebar"
      >
        {isCollapsed ? '→' : '←'}
      </button>
      
      <nav className="sidebar-nav">
        {sections.map((section) => (
          <button
            key={section.id}
            className={`nav-item ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => onSectionChange(section.id)}
            title={section.label}
          >
            <span className="nav-icon">{section.icon}</span>
            {!isCollapsed && <span className="nav-label">{section.label}</span>}
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;
