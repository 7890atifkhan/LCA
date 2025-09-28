import React, { useContext } from 'react';
import './styles.css';
import { I18nContext } from '../contexts/I18nContext';

export default function Footer() {
  const { t } = useContext(I18nContext);
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">{t.brand}</div>
        <div className="site-footer__links">
          <a className="site-footer__link">About</a>
          <a className="site-footer__link">Privacy</a>
          <a className="site-footer__link">Contact</a>
        </div>
        <small className="site-footer__copy">© {new Date().getFullYear()} {t.brand} — Sustainable Metallurgy</small>
      </div>
    </footer>
  );
}
