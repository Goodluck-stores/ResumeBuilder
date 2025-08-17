import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });

  const login = (email, password) => {
    // Mock authentication - in real app, this would be an API call
    const mockUsers = JSON.parse(localStorage.getItem('users') || '[]');
    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      setUser(userWithoutPassword);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      localStorage.setItem('isAuthenticated', 'true');
      return { success: true };
    }
    
    return { success: false, error: 'Invalid credentials' };
  };

  const signup = (userData) => {
    const mockUsers = JSON.parse(localStorage.getItem('users') || '[]');
    
    if (mockUsers.find(u => u.email === userData.email)) {
      return { success: false, error: 'Email already exists' };
    }
    
    const newUser = { ...userData, id: Date.now().toString() };
    mockUsers.push(newUser);
    localStorage.setItem('users', JSON.stringify(mockUsers));
    
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    setIsAuthenticated(true);
    localStorage.setItem('user', JSON.stringify(userWithoutPassword));
    localStorage.setItem('isAuthenticated', 'true');
    
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
    localStorage.removeItem('isAuthenticated');
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated,
      login,
      signup,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  );
};
