import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import './DynamicSection.css';

const DynamicSection = ({ title, sectionKey, fields, defaultItem }) => {
  const { resumeData, addItem, removeItem, updateItem } = useResume();
  const items = resumeData[sectionKey] || [];
  const [expandedItems, setExpandedItems] = useState({});

  const handleAdd = () => {
    const newItem = { ...defaultItem, id: Date.now() };
    addItem(sectionKey, newItem);
    // Expand the newly added item
    setTimeout(() => {
      setExpandedItems(prev => ({ ...prev, [items.length]: true }));
    }, 0);
  };

  const handleRemove = (index) => {
    removeItem(sectionKey, index);
  };

  const handleUpdate = (index, field, value) => {
    const updatedItem = { ...items[index], [field]: value };
    updateItem(sectionKey, index, updatedItem);
  };

  const toggleExpand = (index) => {
    setExpandedItems(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const getItemTitle = (item, index) => {
    if (!item) return `${title.slice(0, -1)} ${index + 1}`;
    if (item.title) return item.title;
    if (item.company) return item.company;
    if (item.name) return item.name;
    if (item.skill) return item.skill;
    if (item.degree) return item.degree;
    return `${title.slice(0, -1)} ${index + 1}`;
  };

  return (
    <div className="form-section">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <button type="button" className="add-btn" onClick={handleAdd}>
          + Add {title.slice(0, -1)}
        </button>
      </div>
      
      {items.map((item, index) => (
        <div key={`${sectionKey}-${index}-${item.id || index}`} className="dynamic-item">
          <div className="item-header">
            <button 
              type="button" 
              className="expand-btn"
              onClick={() => toggleExpand(index)}
            >
              {expandedItems[index] ? '−' : '+'} {getItemTitle(item, index)}
            </button>
            <button 
              type="button" 
              className="remove-btn"
              onClick={() => handleRemove(index)}
            >
              Remove
            </button>
          </div>
          
          {expandedItems[index] && (
            <div className="item-content">
              {fields.map(field => (
                <div key={field.name} className="form-group">
                  <label htmlFor={`${sectionKey}-${index}-${field.name}`}>
                    {field.label} {field.required && '*'}
                  </label>
                  {field.type === 'textarea' ? (
                    <textarea
                      id={`${sectionKey}-${index}-${field.name}`}
                      value={item[field.name] || ''}
                      onChange={(e) => handleUpdate(index, field.name, e.target.value)}
                      required={field.required}
                      placeholder={field.placeholder}
                      rows={field.rows || 3}
                    />
                  ) : (
                    <input
                      type={field.type || 'text'}
                      id={`${sectionKey}-${index}-${field.name}`}
                      value={item[field.name] || ''}
                      onChange={(e) => handleUpdate(index, field.name, e.target.value)}
                      required={field.required}
                      placeholder={field.placeholder}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default DynamicSection;
