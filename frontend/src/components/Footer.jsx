import React from 'react';
import './styles.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">LCA AI</div>
        <div className="site-footer__links">
          <a className="site-footer__link">About</a>
          <a className="site-footer__link">Privacy</a>
          <a className="site-footer__link">Contact</a>
        </div>
        <small className="site-footer__copy">© {new Date().getFullYear()} LCA AI — Sustainable Metallurgy</small>
      </div>
    </footer>
  );
}
