import React, { useRef } from 'react';
import html2pdf from 'html2pdf.js';
import { useResume } from '../../context/ResumeContext';
import './DownloadButton.css';

const DownloadButton = () => {
  const { resumeData, selectedTemplate } = useResume();
  const resumeRef = useRef(null);

  const handleDownload = async () => {
    const element = document.querySelector('.preview-container');
    if (!element) return;

    const opt = {
      margin: 0.5,
      filename: `${resumeData.personalDetails.fullName || 'resume'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true,
        letterRendering: true,
      },
      jsPDF: { 
        unit: 'in', 
        format: 'letter', 
        orientation: 'portrait' 
      }
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="download-controls">
      <button className="download-btn primary" onClick={handleDownload}>
        📄 Download PDF
      </button>
      <button className="download-btn secondary" onClick={handlePrint}>
        🖨️ Print
      </button>
    </div>
  );
};

export default DownloadButton;
