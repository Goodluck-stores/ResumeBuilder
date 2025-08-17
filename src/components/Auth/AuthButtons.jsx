import React from 'react';
import { useAuth } from '../../context/AuthContext';
import './AuthButtons.css';

const AuthButtons = () => {
  const { isAuthenticated, logout } = useAuth();

  const handleAuthNavigation = (view) => {
    window.location.hash = view;
  };

  return (
    <div className="auth-buttons">
      {!isAuthenticated ? (
        <>
          <button className="auth-btn login-btn" onClick={() => handleAuthNavigation('login')}>
            Sign In
          </button>
          <button className="auth-btn signup-btn" onClick={() => handleAuthNavigation('signup')}>
            Sign Up
          </button>
        </>
      ) : (
        <button className="auth-btn logout-btn" onClick={logout}>
          Sign In
        </button>
      )}
    </div>
  );
};

export default AuthButtons;
