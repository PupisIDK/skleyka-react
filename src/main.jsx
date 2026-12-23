import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { SavedProvider } from './context/SavedContext';
import './App.css';

// Здесь React подключается к блоку root из index.html.
createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HashRouter future={{ v7_startTransition: false, v7_relativeSplatPath: true }}>
      <SavedProvider><App /></SavedProvider>
    </HashRouter>
  </React.StrictMode>,
);
