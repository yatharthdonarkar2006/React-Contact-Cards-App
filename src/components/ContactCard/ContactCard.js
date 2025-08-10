import React from 'react';
import './ContactCard.css';

const ContactCard = ({ contact, onDelete }) => {
  const { firstName, lastName, email, phone, company, position } = contact;

  const getInitials = () => {
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete ${firstName} ${lastName}?`)) {
      onDelete();
    }
  };

  return (
    <div className="contact-card">
      <div className="card-header">
        <div className="avatar">
          <span className="initials">{getInitials()}</span>
        </div>
        <button className="delete-btn" onClick={handleDelete} title="Delete contact">
          ×
        </button>
      </div>
      
      <div className="card-body">
        <h3 className="contact-name">{firstName} {lastName}</h3>
        
        {(company || position) && (
          <div className="contact-company">
            {company && <span className="company">{company}</span>}
            {company && position && <span className="separator">•</span>}
            {position && <span className="position">{position}</span>}
          </div>
        )}
        
        <div className="contact-info">
          <div className="info-item">
            <span className="icon">📧</span>
            <a href={`mailto:${email}`} className="email-link">{email}</a>
          </div>
          
          <div className="info-item">
            <span className="icon">📞</span>
            <a href={`tel:${phone}`} className="phone-link">{phone}</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCard; 