import React, { useEffect, useState } from 'react';
import { Mic2 } from 'lucide-react';

const SplashScreen = ({ onFinish }) => {
  const [isLogoFading, setIsLogoFading] = useState(false);
  const [isSlidingUp, setIsSlidingUp] = useState(false);

  useEffect(() => {
    // Prevent scrolling and layout shifts while active
    document.body.style.overflow = 'hidden';

    const logoTimer = setTimeout(() => {
      setIsLogoFading(true);
    }, 1500);

    const slideTimer = setTimeout(() => {
      setIsSlidingUp(true);
      document.body.style.overflow = 'unset';
    }, 1800);

    const removeTimer = setTimeout(() => {
      onFinish();
    }, 2600);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(slideTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = 'unset';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`splash-screen ${isSlidingUp ? 'slide-up' : ''}`}>
      <div className={`splash-logo ${isLogoFading ? 'fade' : ''}`}>
        <Mic2 size={80} color="var(--accent-color)" strokeWidth={1.5} style={{ marginBottom: '1rem' }} />
        <h1 style={{ fontSize: '3.5rem', margin: 0, color: 'var(--text-primary)', letterSpacing: '0.1em' }}>山小屋スタジオ</h1>
        <p style={{ color: 'var(--accent-alt)', fontWeight: 'bold', letterSpacing: '0.25em', fontSize: '1.2rem', marginTop: '0.5rem' }}>
          YAMAGOYA STUDIO
        </p>
      </div>
    </div>
  );
};

export default SplashScreen;
