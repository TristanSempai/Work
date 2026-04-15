# Modern Website Template

A modern, responsive React website template with multiple pages, routing, and a professional design.

## Features

- **Multi-page routing** - Home, About, and Contact pages using React Router v6
- **Persistent Layout** - Header and Footer remain visible while main content changes
- **Modern Design** - Clean, contemporary styling with gradient effects and smooth animations
- **Responsive** - Fully responsive design that works on all device sizes
- **Interactive Form** - Functional contact form with validation feedback
- **Template Content** - Pre-populated with sample content and images
- **Professional Navigation** - Active link indicators and smooth transitions

## Project Structure

```
Website Tempate/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Layout.js        # Main layout wrapper
│   │   ├── Header.js        # Navigation header
│   │   └── Footer.js        # Footer component
│   ├── pages/
│   │   ├── Home.js          # Home page
│   │   ├── About.js         # About page
│   │   └── Contact.js       # Contact page
│   ├── styles/
│   │   ├── index.css        # Global styles
│   │   ├── App.css          # App-wide utilities
│   │   ├── Layout.css       # Layout styles
│   │   ├── Header.css       # Header & navbar styles
│   │   ├── Footer.css       # Footer styles
│   │   └── Pages.css        # All page-specific styles
│   ├── App.js              # Main app with routing
│   └── index.js            # React entry point
├── package.json
├── .gitignore
└── README.md
```

## Installation

1. Navigate to the project directory:
```bash
cd "Website Tempate"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Runs the test suite
- `npm eject` - Ejects from create-react-app (one-way operation)

## Customization

### Update Site Name
Change "ModernHub" to your desired site name in:
- [src/components/Header.js](src/components/Header.js)
- [src/components/Footer.js](src/components/Footer.js)

### Modify Colors
The color scheme uses blue (#3b82f6) and purple (#8b5cf6) gradients. Update these in:
- [src/styles/Header.css](src/styles/Header.css)
- [src/styles/Footer.css](src/styles/Footer.css)
- [src/styles/Pages.css](src/styles/Pages.css)

### Replace Images
The template uses placeholder images from Unsplash. Replace image URLs in:
- [src/pages/Home.js](src/pages/Home.js)
- [src/pages/About.js](src/pages/About.js)
- [src/pages/Contact.js](src/pages/Contact.js)

### Add New Pages
1. Create a new file in `src/pages/`
2. Create the page component
3. Add a route in `src/App.js`
4. Add a navigation link in `src/components/Header.js`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Technologies Used

- React 18.2
- React Router v6
- CSS3 with Flexbox and Grid
- Modern JavaScript (ES6+)

## License

This template is free to use and modify for your projects.

## Support

For questions or issues, feel free to reach out or check the React and React Router documentation:
- [React Docs](https://react.dev)
- [React Router Docs](https://reactrouter.com)
