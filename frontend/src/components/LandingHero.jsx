import React, { useContext } from 'react';
import './styles.css';
import { I18nContext } from '../contexts/I18nContext';

export default function LandingHero() {
  const { t } = useContext(I18nContext);
  return (
    <header className="hero">
      <div className="hero__inner">
        <h1 className="hero__title">{t.home_title}</h1>
        <p className="hero__subtitle">
          Rapidly assess environmental impacts of metals with AI-augmented Life Cycle Assessment —
          compare raw vs recycled flows, visualize emissions, and export results.
        </p>
        <div className="hero__ctas">
          <button className="lca-btn lca-btn--primary">{t.get_started}</button>
          <button className="lca-btn lca-btn--ghost">{t.book_demo}</button>
        </div>
      </div>
      <div className="hero__visual" aria-hidden>
        <svg viewBox="0 0 600 300" className="hero__wave" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id="g1" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#2E8B57" />
              <stop offset="100%" stopColor="#1E90FF" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="600" height="300" rx="12" fill="url(#g1)" opacity="0.08" />
        </svg>
      </div>
    </header>
  );
}
