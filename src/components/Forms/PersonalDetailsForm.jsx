import React from 'react';
import { useResume } from '../../context/ResumeContext';
import './PersonalDetailsForm.css';

const PersonalDetailsForm = () => {
  const { resumeData, updatePersonalDetails } = useResume();
  const { personalDetails } = resumeData;

  const handleChange = (e) => {
    const { name, value } = e.target;
    updatePersonalDetails({ ...personalDetails, [name]: value });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updatePersonalDetails({ ...personalDetails, photo: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    updatePersonalDetails({ ...personalDetails, photo: '' });
  };

  return (
    <div className="form-section">
      <h2>Personal Details</h2>
      
      <div className="photo-upload-section">
        <div className="photo-container">
          {personalDetails.photo ? (
            <div className="photo-preview">
              <img src={personalDetails.photo} alt="Profile" className="profile-photo" />
              <button type="button" className="remove-photo-btn" onClick={handleRemovePhoto}>
                Remove Photo
              </button>
            </div>
          ) : (
            <div className="photo-placeholder">
              <div className="photo-icon">📷</div>
              <p>Upload your passport-style photo</p>
            </div>
          )}
        </div>
        <input
          type="file"
          accept="image/*"
          onChange={handlePhotoUpload}
          className="photo-input"
          id="photo-upload"
        />
        <label htmlFor="photo-upload" className="photo-upload-btn">
          Choose Photo
        </label>
      </div>

      <div className="form-group">
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={personalDetails.fullName}
          onChange={handleChange}
          placeholder="John Doe"
        />
      </div>
      <div className="form-group">
        <label>Email</label>
        <input
          type="email"
          name="email"
          value={personalDetails.email}
          onChange={handleChange}
          placeholder="john.doe@email.com"
        />
      </div>
      <div className="form-group">
        <label>Phone</label>
        <input
          type="tel"
          name="phone"
          value={personalDetails.phone}
          onChange={handleChange}
          placeholder="+1 (555) 123-4567"
        />
      </div>
      <div className="form-group">
        <label>LinkedIn</label>
        <input
          type="url"
          name="linkedin"
          value={personalDetails.linkedin}
          onChange={handleChange}
          placeholder="https://linkedin.com/in/johndoe"
        />
      </div>
      <div className="form-group">
        <label>GitHub</label>
        <input
          type="url"
          name="github"
          value={personalDetails.github}
          onChange={handleChange}
          placeholder="https://github.com/johndoe"
        />
      </div>
      <div className="form-group">
        <label>Website</label>
        <input
          type="url"
          name="website"
          value={personalDetails.website}
          onChange={handleChange}
          placeholder="https://johndoe.dev"
        />
      </div>
      <div className="form-group">
        <label>Address</label>
        <input
          type="text"
          name="address"
          value={personalDetails.address}
          onChange={handleChange}
          placeholder="San Francisco, CA"
        />
      </div>
      <div className="form-group">
        <label>Professional Summary</label>
        <textarea
          name="summary"
          value={personalDetails.summary}
          onChange={handleChange}
          placeholder="Brief summary of your professional background and career objectives..."
          rows={4}
        />
      </div>
    </div>
  );
};

export default PersonalDetailsForm;
