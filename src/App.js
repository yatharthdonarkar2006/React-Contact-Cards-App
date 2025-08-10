import React, { useState } from 'react';
import './App.css';
import ContactForm from './components/ContactForm/ContactForm';
import UserList from './components/UserList/UserList';

function App() {
  const [contacts, setContacts] = useState([]);

  const addContact = (newContact) => {
    setContacts([...contacts, { ...newContact, id: Date.now() }]);
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Contact Cards Manager</h1>
        <p>Create and manage your contacts</p>
      </header>
      
      <main className="App-main">
        <ContactForm onAddContact={addContact} />
        <UserList contacts={contacts} onDeleteContact={deleteContact} />
      </main>
    </div>
  );
}

export default App; 