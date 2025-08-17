import React from 'react';
import './ModernTemplate.css';

const ModernTemplate = ({ data }) => {
  const { personalDetails, education, experience, projects, skills, certifications } = data;

  return (
    <div className="modern-template">
      <header className="modern-header">
        <div className="header-content">
          <h1 className="name">{personalDetails.fullName}</h1>
          <div className="contact-info">
            {personalDetails.email && <span>{personalDetails.email}</span>}
            {personalDetails.phone && <span>• {personalDetails.phone}</span>}
            {personalDetails.address && <span>• {personalDetails.address}</span>}
          </div>
          <div className="social-links">
            {personalDetails.linkedin && <a href={personalDetails.linkedin}>LinkedIn</a>}
            {personalDetails.github && <a href={personalDetails.github}>GitHub</a>}
            {personalDetails.website && <a href={personalDetails.website}>Website</a>}
          </div>
        </div>
      </header>

      <div className="modern-content">
        {personalDetails.summary && (
          <section className="summary-section">
            <h2>Professional Summary</h2>
            <p>{personalDetails.summary}</p>
          </section>
        )}

        {education.length > 0 && (
          <section className="education-section">
            <h2>Education</h2>
            {education.map((edu, index) => (
              <div key={index} className="education-item">
                <h3>{edu.degree}</h3>
                <p className="institution">{edu.institution}</p>
                <p className="date">{edu.startDate} - {edu.endDate}</p>
                {edu.description && <p className="description">{edu.description}</p>}
              </div>
            ))}
          </section>
        )}

        {experience.length > 0 && (
          <section className="experience-section">
            <h2>Work Experience</h2>
            {experience.map((exp, index) => (
              <div key={index} className="experience-item">
                <h3>{exp.position}</h3>
                <p className="company">{exp.company}</p>
                <p className="date">{exp.startDate} - {exp.endDate}</p>
                <p className="description">{exp.description}</p>
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section className="projects-section">
            <h2>Projects</h2>
            {projects.map((project, index) => (
              <div key={index} className="project-item">
                <h3>{project.name}</h3>
                <p className="tech">{project.technologies}</p>
                <p className="description">{project.description}</p>
                {project.link && <a href={project.link} className="project-link">View Project</a>}
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section className="projects-section">
            <h2>Projects</h2>
            {projects.map((project, index) => (
              <div key={index} className="project-item">
                <h3>{project.name}</h3>
                <p className="tech">{project.technologies}</p>
                <p className="description">{project.description}</p>
                {project.link && <a href={project.link} className="project-link">View Project</a>}
              </div>
            ))}
          </section>
        )}

        {certifications.length > 0 && (
          <section className="certifications-section">
            <h2>Certifications</h2>
            {certifications.map((cert, index) => (
              <div key={index} className="cert-item">
                <h3>{cert.name}</h3>
                <p className="issuer">{cert.issuer}</p>
                <p className="date">{cert.date}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;
