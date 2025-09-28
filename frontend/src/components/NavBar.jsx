import React from 'react';
import './styles.css';

export default function NavBar() {
  return (
    <nav className="lca-nav">
      <div className="lca-nav__brand">LCA AI</div>
      <ul className="lca-nav__links">
        <li className="lca-nav__item">Home</li>
        <li className="lca-nav__item">How it Works</li>
        <li className="lca-nav__item">Features</li>
        <li className="lca-nav__item">Dashboard</li>
        <li className="lca-nav__item">Contact</li>
      </ul>
      <div className="lca-nav__actions">
        <button className="lca-btn lca-btn--ghost">Book a Demo</button>
        <button className="lca-btn lca-btn--primary">Get Started</button>
      </div>
    </nav>
  );
}
