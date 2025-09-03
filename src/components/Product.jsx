import React from 'react';
import './Product.css';

export default function Product({ title, subtitle, price, image, ctaLabel = 'Buy now' }) {
  return (
    <div className="product-card">
      <div className="product-media" style={{ backgroundImage: `url(${image})` }} />
      <div className="product-body">
        <div className="product-titles">
          <h3 className="product-title">{title}</h3>
          {subtitle && <p className="product-subtitle">{subtitle}</p>}
        </div>
        <div className="product-meta">
          {price && <div className="product-price">{price}</div>}
          <button className="btn btn-primary btn-sm" type="button">{ctaLabel}</button>
        </div>
      </div>
    </div>
  );
}


