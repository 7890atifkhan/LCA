import React from 'react';
import './styles.css';

export default function NavBar() {
  return (
    <nav className="lca-nav">
      <div className="lca-nav__brand">LCA AI</div>
      <ul className="lca-nav__links">
        <li className="lca-nav__item"><a href="/">Home</a></li>
        <li className="lca-nav__item"><a href="/how">How it Works</a></li>
        <li className="lca-nav__item"><a href="/features">Features</a></li>
        <li className="lca-nav__item"><a href="/dashboard">Dashboard</a></li>
        <li className="lca-nav__item"><a href="/contact">Contact</a></li>
      </ul>
      <div className="lca-nav__actions">
        <a href="/demo"><button className="lca-btn lca-btn--ghost">Book a Demo</button></a>
        <a href="/signup"><button className="lca-btn lca-btn--primary">Get Started</button></a>
      </div>
    </nav>
  );
}
