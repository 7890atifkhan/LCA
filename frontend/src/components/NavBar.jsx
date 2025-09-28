import React from 'react';
import './styles.css';

import React, { useContext } from 'react';
import './styles.css';
import { ThemeContext } from '../contexts/ThemeContext';
import { I18nContext } from '../contexts/I18nContext';

export default function NavBar() {
  const { toggle, theme } = useContext(ThemeContext);
  const { locale, setLocale, t } = useContext(I18nContext);

  return (
    <nav className="lca-nav">
      <div className="lca-nav__brand">{t.brand}</div>
      <ul className="lca-nav__links">
        <li className="lca-nav__item"><a href="/">Home</a></li>
        <li className="lca-nav__item"><a href="/how">How it Works</a></li>
        <li className="lca-nav__item"><a href="/features">Features</a></li>
        <li className="lca-nav__item"><a href="/dashboard">Dashboard</a></li>
        <li className="lca-nav__item"><a href="/contact">Contact</a></li>
      </ul>
      <div className="lca-nav__actions">
        <select value={locale} onChange={e=>setLocale(e.target.value)} style={{borderRadius:10,padding:'6px 8px'}}>
          <option value="en">EN</option>
          <option value="es">ES</option>
        </select>

        <button className="lca-btn lca-btn--ghost" onClick={toggle} title="Toggle theme">{theme === 'light' ? '🌞' : '🌙'}</button>

        <a href="/demo"><button className="lca-btn lca-btn--ghost">{t.book_demo}</button></a>
        <a href="/signup"><button className="lca-btn lca-btn--primary">{t.get_started}</button></a>
      </div>
    </nav>
  );
}
