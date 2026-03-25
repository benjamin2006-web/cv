// components/SuccessModal.jsx
import React, { useEffect } from 'react';
import './SuccessModal.css';

const SuccessModal = ({ language }) => {
  const text =
    language === 'en'
      ? {
          title: 'Message Sent!',
          message:
            "Your message has been sent successfully. I'll get back to you soon!",
        }
      : {
          title: 'Ubutumwa Bwoherejwe!',
          message: 'Ubutumwa bwawe bwoherejwe neza. Nzakubwira vuba!',
        };

  return (
    <div className='success-modal-overlay'>
      <div className='success-modal'>
        <i className='bi bi-check-circle-fill'></i>
        <h3>{text.title}</h3>
        <p>{text.message}</p>
      </div>
    </div>
  );
};

export default SuccessModal;
