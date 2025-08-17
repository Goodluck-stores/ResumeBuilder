import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ResumeProvider } from './context/ResumeContext';
import Header from './components/Layout/Header';
import PersonalDetailsForm from './components/Forms/PersonalDetailsForm';
import DynamicSection from './components/Forms/DynamicSection';
import ResumePreview from './components/ResumePreview/ResumePreview';
import TemplateSelector from './components/Controls/TemplateSelector';
import DownloadButton from './components/Controls/DownloadButton';
import Homepage from './components/Homepage/Homepage';
import Loading from './components/Loading/Loading';
import Sidebar from './components/Layout/Sidebar';
import LoginForm from './components/Auth/LoginForm';
import SignupForm from './components/Auth/SignupForm';
import './App.css';

const educationFields = [
  { name: 'degree', label: 'Degree', type: 'text', required: true, placeholder: 'Bachelor of Science in Computer Science' },
  { name: 'institution', label: 'Institution', type: 'text', required: true, placeholder: 'University Name' },
  { name: 'startDate', label: 'Start Date', type: 'text', required: true, placeholder: 'MM/YYYY' },
  { name: 'endDate', label: 'End Date', type: 'text', required: true, placeholder: 'MM/YYYY or Present' },
  { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Key achievements, GPA, relevant coursework...' }
];

const experienceFields = [
  { name: 'position', label: 'Position', type: 'text', required: true, placeholder: 'Software Engineer' },
  { name: 'company', label: 'Company', type: 'text', required: true, placeholder: 'Company Name' },
  { name: 'startDate', label: 'Start Date', type: 'text', required: true, placeholder: 'MM/YYYY' },
  { name: 'endDate', label: 'End Date', type: 'text', required: true, placeholder: 'MM/YYYY or Present' },
  { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Describe your responsibilities and achievements...' }
];

const projectFields = [
  { name: 'name', label: 'Project Name', type: 'text', required: true, placeholder: 'E-commerce Platform' },
  { name: 'technologies', label: 'Technologies Used', type: 'text', placeholder: 'React, Node.js, MongoDB' },
  { name: 'description', label: 'Description', type: 'textarea', required: true, placeholder: 'Describe the project and your role...' },
  { name: 'link', label: 'Project Link', type: 'url', placeholder: 'https://github.com/username/project' }
];

const certificationFields = [
  { name: 'name', label: 'Certification Name', type: 'text', required: true, placeholder: 'AWS Certified Solutions Architect' },
  { name: 'issuer', label: 'Issuing Organization', type: 'text', required: true, placeholder: 'Amazon Web Services' },
  { name: 'date', label: 'Date Obtained', type: 'text', required: true, placeholder: 'MM/YYYY' }
];

function App() {
  const { isAuthenticated } = useAuth();
  const [showBuilder, setShowBuilder] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [activeSection, setActiveSection] = useState('personal');
  const [authView, setAuthView] = useState('login');

  const handleStartBuilding = () => {
    setIsLoading(true);
    setTimeout(() => {
      setShowBuilder(true);
      setIsLoading(false);
    }, 2000);
  };

  const handleGoHome = () => {
    setIsLoading(true);
    setTimeout(() => {
      setShowBuilder(false);
      setIsLoading(false);
    }, 2000);
  };

  const handleLoginSuccess = () => {
    setShowBuilder(false);
  };

  const handleSignupSuccess = () => {
    setShowBuilder(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="auth-page">
        {authView === 'login' ? (
          <LoginForm 
            onSwitchToSignup={() => setAuthView('signup')} 
            onLoginSuccess={handleLoginSuccess}
          />
        ) : (
          <SignupForm 
            onSwitchToLogin={() => setAuthView('login')} 
            onSignupSuccess={handleSignupSuccess}
          />
        )}
      </div>
    );
  }

  if (isLoading) {
    return (
      <ResumeProvider>
        <Loading />
      </ResumeProvider>
    );
  }

  if (!showBuilder) {
    return (
      <ResumeProvider>
        <div className="app">
          <Header onGoHome={handleGoHome} />
          <Homepage onStartBuilding={handleStartBuilding} />
        </div>
      </ResumeProvider>
    );
  }

  return (
    <ResumeProvider>
      <div className="app">
        <Header onGoHome={handleGoHome} />
        <div className="builder-layout">
          <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />
          <main className="main-content">
            <div className="form-panel">
              {activeSection === 'personal' && <PersonalDetailsForm />}
              {activeSection === 'education' && (
                <DynamicSection
                  title="Education"
                  sectionKey="education"
                  fields={educationFields}
                  defaultItem={{
                    degree: '',
                    institution: '',
                    startDate: '',
                    endDate: '',
                    description: ''
                  }}
                />
              )}
              {activeSection === 'experience' && (
                <DynamicSection
                  title="Work Experience"
                  sectionKey="experience"
                  fields={experienceFields}
                  defaultItem={{
                    position: '',
                    company: '',
                    startDate: '',
                    endDate: '',
                    description: ''
                  }}
                />
              )}
              {activeSection === 'projects' && (
                <DynamicSection
                  title="Projects"
                  sectionKey="projects"
                  fields={projectFields}
                  defaultItem={{
                    name: '',
                    technologies: '',
                    description: '',
                    link: ''
                  }}
                />
              )}
              {activeSection === 'skills' && (
                <DynamicSection
                  title="Skills"
                  sectionKey="skills"
                  fields={[{ name: 'skill', label: 'Skill', type: 'text', placeholder: 'JavaScript' }]}
                  defaultItem={{ skill: '' }}
                />
              )}
              {activeSection === 'certifications' && (
                <DynamicSection
                  title="Certifications"
                  sectionKey="certifications"
                  fields={certificationFields}
                  defaultItem={{
                    name: '',
                    issuer: '',
                    date: ''
                  }}
                />
              )}
            </div>

            <div className="preview-panel">
              <TemplateSelector />
              <DownloadButton />
              <ResumePreview />
            </div>
          </main>
        </div>
      </div>
    </ResumeProvider>
  );
}

export default App;
