import React from 'react';
import './Showcase.css';

const Shot = ({ title, tag, image }) => (
  <div className="shot">
    <div className="shot-media" style={{ backgroundImage: `url(${image})` }} />
    <div className="shot-meta">
      <span className="shot-tag">{tag}</span>
      <strong>{title}</strong>
      <span>Impact-driven design and delivery</span>
    </div>
  </div>
);

const Showcase = () => {
  return (
    <section id="work" className="showcase-section">
      <div className="container">
        <div className="showcase-head">
          <span className="pill">Selected work</span>
          <h2>Quiet confidence</h2>
          <p className="lede">A glimpse at how we blend aesthetics with measurable outcomes.</p>
        </div>
        <div className="showcase-grid">
          <Shot title="Project Aurora" tag="Case Study" image="https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1200&auto=format&fit=crop" />
          <Shot title="Project Loom" tag="Product" image="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?q=80&w=1200&auto=format&fit=crop" />
          <Shot title="Project Wave" tag="Brand" image="https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop" />
        </div>
      </div>
    </section>
  );
}

export default Showcase;


