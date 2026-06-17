import React from 'react';

interface LoaderProps {
  hidden: boolean;
}

const Loader: React.FC<LoaderProps> = ({ hidden }) => {
  return (
    <div className={`loader-overlay ${hidden ? 'hidden' : ''}`}>
      <div className="loader-ring" />
      <div className="loader-logo">HiFi_CodeIT</div>
      <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
        Loading Experience...
      </p>
    </div>
  );
};

export default Loader;
