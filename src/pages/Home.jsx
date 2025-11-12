// src/pages/Home.jsx (or wherever your Home component lives)
import React, { useEffect } from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import Trust from '../components/Trust';
import Abouts from '../components/Abouts';
import Questions from '../components/Questions';

const Home = () => {
  useEffect(() => {
    // Add the script
    const script = document.createElement('script');
    script.src = "https://elfsightcdn.com/platform.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup on unmount
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div>
      <Hero />
      <Stats />
      <Trust />
      <Abouts />
      <Questions />

      <div className="elfsight-app-965cfcc6-9ce8-4da1-b775-fe78559711fd" data-elfsight-app-lazy></div>
    </div>
  );
};

export default Home;
