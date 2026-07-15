import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Show splash for 2.5 seconds, then fade out
    const timer1 = setTimeout(() => {
      setIsFadingOut(true);
    }, 2000);

    const timer2 = setTimeout(() => {
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  return (
    <div className={`loading-container ${isFadingOut ? 'fade-out' : ''}`}>
      <div className="loading-content">
        <div className="racket-icon-wrapper">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="80"
            height="80"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="racket-icon"
          >
            <path d="m14 10-6-6-2.5 2.5a5 5 0 0 0 0 7l6 6" />
            <path d="M11.5 11.5 17 6c1.1-1.1 2.9-1.1 4 0s1.1 2.9 0 4l-5.5 5.5" />
            <path d="M16 8 8 16" />
            <path d="m9 15-4 4" />
          </svg>
        </div>
        <h1 className="loading-title">CourtBook</h1>
        <p className="loading-subtitle">Premium Tennis & Padel Experience</p>
        <div className="loading-bar-container">
          <div className="loading-bar-fill"></div>
        </div>
      </div>
    </div>
  );
};
