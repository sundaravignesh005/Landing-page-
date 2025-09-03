import React from 'react';
import './Features.css';

const Feature = ({ icon, title, desc }) => (
  <div className="feature-card">
    <div className="feature-icon">{icon}</div>
    <h3>{title}</h3>
    <p>{desc}</p>
  </div>
);

const Features = () => {
  return (
    <section id="services" className="features">
      <div className="container">
        <div className="features-head">
          <span className="pill">What we do</span>
          <h2>Distinct outcomes, end‑to‑end</h2>
          <p className="lede">From research to refinement, we partner closely to ship meaningful products.</p>
        </div>
        <div className="features-grid">
          <Feature icon="◎" title="Brand systems" desc="Identity, voice, and scalable design languages." />
          <Feature icon="◆" title="Product design" desc="Flows and interfaces that feel inevitable." />
          <Feature icon="✦" title="Engineering" desc="Modern stacks, high performance, maintainable code." />
          <Feature icon="↗" title="Launch & growth" desc="Polished delivery and iteration loops that compound value." />
        </div>
      </div>
    </section>
  );
}

export default Features;


