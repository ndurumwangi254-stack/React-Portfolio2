import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';  // this will import App.jsx if named that way

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);