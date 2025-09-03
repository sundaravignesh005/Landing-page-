import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <p className="eyebrow">Design • Strategy • Engineering</p>
          <h1>Elevate the ordinary with <span className="grad">ADISHTU</span></h1>
          <p className="subtitle">We craft distinctive digital experiences—quietly bold, meticulously refined, and unmistakably yours.</p>
          <div className="hero-actions">
            <a href="#shop" className="btn btn-primary">Shop now</a>
            <a href="#about" className="btn btn-outline">Learn more</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="blob blob-1"></div>
          <div className="blob blob-2"></div>
          <div className="blob blob-3"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;


