// components/Footer.jsx
import React from 'react';
import './Footer.css';

const translations = {
  en: {
    rights: 'All rights reserved.',
    crafted: 'Crafted with passion for software development',
  },
  rw: {
    rights: 'Uburenganzira bwose bwemejwe.',
    crafted: "Byakozwe n'urukundo rwo gukora software",
  },
};

const Footer = ({ language }) => {
  const t = translations[language];
  const currentYear = new Date().getFullYear();

  return (
    <footer className='footer'>
      <div className='container-custom'>
        <div className='social-links'>
          <a
            href='https://github.com/benjamin2006-web'
            target='_blank'
            rel='noopener noreferrer'
          >
            <i className='bi bi-github'></i>
          </a>
          <a
            href='https://youtube.com/@benjamincoder'
            target='_blank'
            rel='noopener noreferrer'
          >
            <i className='bi bi-youtube'></i>
          </a>
          <a
            href='https://facebook.com/asbenjamin'
            target='_blank'
            rel='noopener noreferrer'
          >
            <i className='bi bi-facebook'></i>
          </a>
          <a href='mailto:benjaminsibomana1@gmail.com'>
            <i className='bi bi-envelope'></i>
          </a>
          <a
            href='https://linkedin.com/in/sibomana-benjamin'
            target='_blank'
            rel='noopener noreferrer'
          >
            <i className='bi bi-linkedin'></i>
          </a>
        </div>

        <div className='contact-info'>
          <p>
            <i className='bi bi-envelope'></i> benjaminsibomana1@gmail.com
          </p>
          <p>
            <i className='bi bi-whatsapp'></i> +250 792 098 874
          </p>
        </div>

        <div className='copyright'>
          <p>
            &copy; {currentYear} Benjamin Sibomana. {t.rights}
          </p>
          <p>
            <i className='bi bi-heart-fill text-danger'></i> {t.crafted}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
