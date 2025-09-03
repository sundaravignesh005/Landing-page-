import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container about-inner">
        <div className="about-text">
          <h2>About ADISHTU</h2>
          <p>ADISHTU blends aesthetics with performance. We obsess over details, from system design to the final pixel, delivering work that feels inevitable and enduring.</p>
          <ul className="about-list">
            <li>End-to-end partnership</li>
            <li>Design systems at scale</li>
            <li>High performance engineering</li>
          </ul>
        </div>
        <div className="about-art">
          <div className="about-card"></div>
          <div className="about-card about-card--alt"></div>
        </div>
      </div>
    </section>
  );
}

export default About;


