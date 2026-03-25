// components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import './Navbar.css';

const translations = {
  en: {
    home: 'Home',
    skills: 'Skills',
    projects: 'Projects',
    contact: 'Contact',
  },
  rw: {
    home: 'Ahabanza',
    skills: 'Ubumenyi',
    projects: 'Imyirongo',
    contact: 'Aho Tugana',
  },
};

const Navbar = ({ theme, language, toggleTheme, toggleLanguage }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[language];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setMobileMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className='navbar-react'>
      <div className='nav-container'>
        <div className='nav-logo' onClick={() => scrollToSection('home')}>
          <i className='bi bi-code-square'></i>
          <span>Benjamin.dev</span>
        </div>

        <div className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          {Object.entries(t).map(([key, label]) => (
            <a
              key={key}
              className={`nav-link ${activeSection === key ? 'active' : ''}`}
              onClick={() => scrollToSection(key)}
            >
              {label}
            </a>
          ))}
          <div className='nav-actions'>
            <button className='theme-toggle' onClick={toggleTheme}>
              <i
                className={
                  theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill'
                }
              ></i>
            </button>
            <button className='lang-toggle' onClick={toggleLanguage}>
              <i className='bi bi-globe'></i>
              <span>{language === 'en' ? 'EN' : 'RW'}</span>
            </button>
          </div>
        </div>

        <button
          className='mobile-menu-btn'
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <i className={mobileMenuOpen ? 'bi bi-x-lg' : 'bi bi-list'}></i>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
