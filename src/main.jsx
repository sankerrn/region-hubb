import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import MainRoutes from './routes/MainRoutes';
import AOS from 'aos';
import 'aos/dist/aos.css';


// Create AOS initialization wrapper component
const AOSInitializer = ({ children }) => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true
    });
  }, []);

  return children;
};

// Render the app
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AOSInitializer>
      <MainRoutes />
    </AOSInitializer>
  </BrowserRouter>
);