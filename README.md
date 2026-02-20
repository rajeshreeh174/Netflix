# Netflix-Style Movie Web Application

A production-ready movie web application built with React, Vite, and Tailwind CSS.

## Features

- 🔐 Authentication system (Signup/Login)
- 🎬 Movie search and browsing
- 📱 Responsive design
- 🎨 Modern Netflix-style UI
- 🔍 Debounced search
- 💾 Session persistence with LocalStorage
- 🛡️ Protected routes

## Tech Stack

- React.js (with Vite)
- Tailwind CSS
- React Router DOM
- Axios
- Context API
- OMDb API

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```
VITE_OMDB_API_KEY=9ea5b6a3
VITE_OMDB_BASE_URL=http://www.omdbapi.com/
```

3. Start the development server:
```bash
npm run dev
```

## Project Structure

```
src/
 ├── components/     # Reusable UI components
 ├── pages/         # Page components
 ├── context/       # React Context providers
 ├── services/      # API services
 ├── routes/        # Route configuration
 ├── hooks/         # Custom React hooks
 ├── utils/         # Utility functions
 ├── App.jsx        # Main App component
 └── main.jsx       # Entry point
```

## Usage

1. Sign up with a new account or login with existing credentials
2. Browse default movies on the dashboard
3. Search for movies using the search bar
4. Click on any movie card to view details
