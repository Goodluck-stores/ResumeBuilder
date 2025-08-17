import React from 'react';
import './ClassicTemplate.css';

const ClassicTemplate = ({ data }) => {
  const { personalDetails, education, experience, projects, skills, certifications } = data;

  return (
    <div className="classic-template">
      <header className="classic-header">
        <h1 className="name">{personalDetails.fullName}</h1>
        <div className="contact-info">
          {personalDetails.email && <span>{personalDetails.email}</span>}
          {personalDetails.phone && <span> | {personalDetails.phone}</span>}
          {personalDetails.address && <span> | {personalDetails.address}</span>}
          {personalDetails.linkedin && <span> | LinkedIn: {personalDetails.linkedin}</span>}
          {personalDetails.github && <span> | GitHub: {personalDetails.github}</span>}
        </div>
      </header>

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
              <div className="item-header">
                <h3>{edu.degree}</h3>
                <span className="date">{edu.startDate} - {edu.endDate}</span>
              </div>
              <p className="institution">{edu.institution}</p>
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
              <div className="item-header">
                <h3>{exp.position}</h3>
                <span className="date">{exp.startDate} - {exp.endDate}</span>
              </div>
              <p className="company">{exp.company}</p>
              <ul className="responsibilities">
                {exp.description.split('\n').map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="projects-section">
          <h2>Projects</h2>
          {projects.map((project, index) => (
            <div key={index} className="project-item">
              <div className="item-header">
                <h3>{project.name}</h3>
                {project.link && <a href={project.link} className="project-link">View Project</a>}
              </div>
              <p className="tech">{project.technologies}</p>
              <ul className="project-description">
                {project.description.split('\n').map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      {skills.length > 0 && (
        <section className="skills-section">
          <h2>Skills</h2>
          <div className="skills-list">
            {skills.map((skill, index) => (
              <span key={index} className="skill-item">{skill}</span>
            ))}
          </div>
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
  );
};

export default ClassicTemplate;
