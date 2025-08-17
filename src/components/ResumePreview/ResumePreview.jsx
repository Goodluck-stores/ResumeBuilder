import React from 'react';
import { useResume } from '../../context/ResumeContext';
import ModernTemplate from './Templates/ModernTemplate';
import ClassicTemplate from './Templates/ClassicTemplate';
import './ResumePreview.css';

const ResumePreview = () => {
  const { resumeData, selectedTemplate } = useResume();

  const renderTemplate = () => {
    switch (selectedTemplate) {
      case 'modern':
        return <ModernTemplate data={resumeData} />;
      case 'classic':
        return <ClassicTemplate data={resumeData} />;
      default:
        return <ModernTemplate data={resumeData} />;
    }
  };

  return (
    <div className="resume-preview">
      <div className="preview-header">
        <h2>Live Preview</h2>
      </div>
      <div className="preview-container">
        {renderTemplate()}
      </div>
    </div>
  );
};

export default ResumePreview;
