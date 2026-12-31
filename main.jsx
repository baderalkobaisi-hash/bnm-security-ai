import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './bnm_security_ai.jsx';
import './styles.css';
createRoot(document.getElementById('root')).render(<App/>);

// Keep the organizer's runtime as separate, unmodified public modules.
import(/* @vite-ignore */ new URL('agents.js', document.baseURI).href).catch(error => {
  const status = document.getElementById('status');
  if (status) status.textContent = 'Runtime unavailable: ' + error.message;
});
