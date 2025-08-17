import React, { createContext, useContext, useState, useEffect } from 'react';

const ResumeContext = createContext();

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};

export const ResumeProvider = ({ children }) => {
  const [resumeData, setResumeData] = useState(() => {
    const saved = localStorage.getItem('resumeData');
    return saved ? JSON.parse(saved) : {
      personalDetails: {
        fullName: '',
        email: '',
        phone: '',
        linkedin: '',
        github: '',
        website: '',
        address: '',
        summary: '',
        photo: ''
      },
      education: [],
      experience: [],
      projects: [],
      skills: [],
      certifications: []
    };
  });

  const [selectedTemplate, setSelectedTemplate] = useState('modern');
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('resumeData', JSON.stringify(resumeData));
  }, [resumeData]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    document.body.classList.toggle('dark-mode', darkMode);
  }, [darkMode]);

  const updatePersonalDetails = (details) => {
    setResumeData(prev => ({ ...prev, personalDetails: details }));
  };

  const updateSection = (section, data) => {
    setResumeData(prev => ({ ...prev, [section]: data }));
  };

  const addItem = (section, item) => {
    setResumeData(prev => ({
      ...prev,
      [section]: [...prev[section], item]
    }));
  };

  const removeItem = (section, index) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index)
    }));
  };

  const updateItem = (section, index, item) => {
    setResumeData(prev => ({
      ...prev,
      [section]: prev[section].map((oldItem, i) => i === index ? item : oldItem)
    }));
  };

  const resetResume = () => {
    setResumeData({
      personalDetails: {
        fullName: '',
        email: '',
        phone: '',
        linkedin: '',
        github: '',
        website: '',
        address: '',
        summary: ''
      },
      education: [],
      experience: [],
      projects: [],
      skills: [],
      certifications: []
    });
  };

  return (
    <ResumeContext.Provider value={{
      resumeData,
      selectedTemplate,
      darkMode,
      updatePersonalDetails,
      updateSection,
      addItem,
      removeItem,
      updateItem,
      setSelectedTemplate,
      setDarkMode,
      resetResume
    }}>
      {children}
    </ResumeContext.Provider>
  );
};
