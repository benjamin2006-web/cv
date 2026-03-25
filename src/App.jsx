// App.js
import React, { useState, useEffect, useRef } from 'react';
import './App.css';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import SuccessModal from './components/SuccessModal';
import ImageGallery from './components/ImageGallery';

function App() {
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('dark');
  const [language, setLanguage] = useState('en');
  const [showSuccess, setShowSuccess] = useState(false);
  const [galleryImage, setGalleryImage] = useState(null);

  useEffect(() => {
    // Simulate loading or wait for resources
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    // Load saved preferences
    const savedTheme = localStorage.getItem('theme');
    const savedLang = localStorage.getItem('language');
    if (savedTheme) setTheme(savedTheme);
    if (savedLang) setLanguage(savedLang);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'rw' : 'en'));
  };

  const showSuccessModal = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const openGallery = (src) => {
    setGalleryImage(src);
  };

  const closeGallery = () => {
    setGalleryImage(null);
  };

  if (loading) {
    return <LoadingScreen />;
  }

  return (
    <div className='app'>
      <Navbar
        theme={theme}
        language={language}
        toggleTheme={toggleTheme}
        toggleLanguage={toggleLanguage}
      />
      <Hero  language={language} />
      <Skills language={language} />
      <Projects language={language} openGallery={openGallery} />
      <Contact language={language} showSuccessModal={showSuccessModal} />
      <Footer language={language} />

      {showSuccess && <SuccessModal language={language} />}
      {galleryImage && (
        <ImageGallery src={galleryImage} onClose={closeGallery} />
      )}
    </div>
  );
}

export default App;
