import React from 'react';
import { useResume } from '../../context/ResumeContext';
import './TemplateSelector.css';

const TemplateSelector = () => {
  const { selectedTemplate, setSelectedTemplate } = useResume();

  const templates = [
    { id: 'modern', name: 'Modern', description: 'Clean and contemporary design' },
    { id: 'classic', name: 'Classic', description: 'Traditional and professional layout' }
  ];

  return (
    <div className="template-selector">
      <h3>Select Template</h3>
      <div className="template-options">
        {templates.map(template => (
          <label key={template.id} className="template-option">
            <input
              type="radio"
              name="template"
              value={template.id}
              checked={selectedTemplate === template.id}
              onChange={(e) => setSelectedTemplate(e.target.value)}
            />
            <div className="template-card">
              <h4>{template.name}</h4>
              <p>{template.description}</p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default TemplateSelector;
