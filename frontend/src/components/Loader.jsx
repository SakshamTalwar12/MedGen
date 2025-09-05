import React from 'react';
import '../styles/Loader.css';

const Loader = () => {
  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="typing-indicator">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <p className="loader-text">AI is analyzing your medical summary...</p>
      </div>
    </div>
  );
};

export default Loader;
