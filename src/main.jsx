/**
 * @file main.jsx
 * @description Application entry point that mounts the root React tree into
 * `#root` with StrictMode enabled and loads the global stylesheet.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/index.css';

// Hydrate and mount the portfolio SPA
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
