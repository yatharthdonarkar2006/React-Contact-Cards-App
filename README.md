# Contact Cards React App

A modern, responsive React application for managing contact cards with a beautiful UI and modular component architecture.

## Features

- ✨ **Add New Contacts**: Input form with validation for creating new contacts
- 🎨 **Beautiful UI**: Modern design with gradient backgrounds and smooth animations
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🗑️ **Delete Contacts**: Remove contacts with confirmation dialog
- 📧 **Contact Information**: Store and display name, email, phone, company, and position
- 🔗 **Interactive Elements**: Clickable email and phone links
- 🎯 **Form Validation**: Real-time validation with error messages

## Project Structure

```
src/
├── components/
│   ├── ContactForm/
│   │   ├── ContactForm.js      # Form component for adding contacts
│   │   └── ContactForm.css     # Form styling
│   ├── ContactCard/
│   │   ├── ContactCard.js      # Individual contact card component
│   │   └── ContactCard.css     # Card styling
│   └── UserList/
│       ├── UserList.js         # Container for all contact cards
│       └── UserList.css        # List layout styling
├── App.js                      # Main application component
├── App.css                     # Main app styling
├── index.js                    # Application entry point
└── index.css                   # Global styles
```

## Components Overview

### ContactForm
- Handles user input for new contacts
- Includes form validation for required fields
- Resets form after successful submission
- Responsive design with error handling

### ContactCard
- Displays individual contact information
- Shows avatar with initials
- Includes delete functionality
- Clickable email and phone links

### UserList
- Grid layout for displaying all contacts
- Empty state when no contacts exist
- Contact counter display
- Responsive grid that adapts to screen size

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Usage

1. **Adding Contacts**: Use the form on the left side to input contact information
   - Required fields: First Name, Last Name, Email, Phone
   - Optional fields: Company, Position

2. **Viewing Contacts**: All contacts are displayed in a responsive grid on the right side

3. **Deleting Contacts**: Click the red × button on any contact card to remove it

4. **Contact Interaction**: Click on email addresses to open your email client, or phone numbers to initiate calls

## Technologies Used

- **React 18** - Modern React with hooks
- **CSS3** - Custom styling with modern features
- **JavaScript ES6+** - Modern JavaScript syntax
- **Responsive Design** - Mobile-first approach

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

This is a demo project, but feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ using React 