# Companion.AI Frontend

This directory contains the React frontend for the Companion.AI application, a supportive AI companion for mental wellness conversations.

## Features

- Modern React application with functional components and hooks
- Material UI for beautiful, responsive UI components
- Framer Motion for smooth animations and transitions
- Context API for state management
- Responsive design for all device sizes
- Dark/light mode support
- Persona selection for different conversation styles
- Real-time emotion detection feedback

## Directory Structure

```
frontend/
├── public/              # Static files
│   ├── index.html       # HTML template
│   ├── logo.svg         # Application logo
│   └── manifest.json    # Web app manifest
├── src/                 # Source code
│   ├── assets/          # Images and other assets
│   ├── components/      # Reusable UI components
│   ├── context/         # React context providers
│   ├── pages/           # Page components
│   ├── styles/          # CSS and style files
│   ├── utils/           # Utility functions
│   ├── App.js           # Main application component
│   └── index.js         # Application entry point
├── package.json         # Dependencies and scripts
└── README.md            # This file
```

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm (v6 or later)

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm start
```

The application will be available at http://localhost:3000.

### Available Scripts

- `npm start` - Starts the development server
- `npm test` - Runs tests
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App

## Environment Variables

Create a `.env` file in the frontend directory with the following variables:

```
REACT_APP_API_URL=http://localhost:8000
```

## Connecting to the Backend

The frontend communicates with the backend API at the URL specified in the `REACT_APP_API_URL` environment variable. Make sure the backend server is running before using the chat features.

## Learn More

This project was bootstrapped with [Create React App](https://create-react-app.dev/).