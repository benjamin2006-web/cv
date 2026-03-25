// components/ImageGallery.jsx
import React, { useEffect } from 'react';
import './ImageGallery.css';

const ImageGallery = ({ src, onClose }) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className='gallery-overlay' onClick={onClose}>
      <div className='gallery-content' onClick={(e) => e.stopPropagation()}>
        <button className='gallery-close' onClick={onClose}>
          &times;
        </button>
        <img src={src} alt='Gallery' />
      </div>
    </div>
  );
};

export default ImageGallery;
