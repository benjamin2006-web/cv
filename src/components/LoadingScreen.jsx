// components/LoadingScreen.jsx
import React from 'react';
import './LoadingScreen.css';

const LoadingScreen = () => {
  return (
    <div className='loading-screen'>
      <div className='loader-container'>
        <div className='react-loader'>
          <div className='atom-spinner'>
            <div className='spinner-inner'></div>
          </div>
        </div>
        <p className='loading-text'>Loading portfolio...</p>
      </div>
    </div>
  );
};

export default LoadingScreen;
