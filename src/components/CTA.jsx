import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section id="contact" className="cta">
      <div className="container cta-inner">
        <h2>Let’s elevate your next chapter.</h2>
        <p>Tell us where you’re headed—ADISHTU will help you arrive in style.</p>
        <a href="mailto:hello@adishtu.com" className="btn btn-primary">hello@adishtu.com</a>
      </div>
      <div className="shine" aria-hidden="true"></div>
    </section>
  );
}

export default CTA;


