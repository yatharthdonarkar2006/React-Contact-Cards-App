import React from 'react';
import ContactCard from '../ContactCard/ContactCard';
import './UserList.css';

const UserList = ({ contacts, onDeleteContact }) => {
  if (contacts.length === 0) {
    return (
      <div className="user-list-container">
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No contacts yet</h3>
          <p>Add your first contact using the form on the left</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-list-container">
      <div className="user-list-header">
        <h2>Contact List</h2>
        <span className="contact-count">{contacts.length} contact{contacts.length !== 1 ? 's' : ''}</span>
      </div>
      
      <div className="contacts-grid">
        {contacts.map(contact => (
          <ContactCard
            key={contact.id}
            contact={contact}
            onDelete={() => onDeleteContact(contact.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default UserList; 