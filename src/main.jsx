import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

import React from 'react';
import ReactDOM from 'react-dom/client';



import AOS from 'aos';
import 'aos/dist/aos.css';

// AOSni ishga tushirish (Initialization)
AOS.init({
  // Sozlamalar (ixtiyoriy):
  duration: 800,     // Animatsiya davomiyligi (ms)
  easing: 'ease-in-out', // Harakat turi
  once: false,       // Har gal skrol qilganda takrorlansinmi?
  mirror: true,      // Skrol tepaga qaytganda ham animatsiya bo'lsinmi?
  anchorPlacement: 'top-bottom', // Element ekranga kirishi bilan boshlash
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
