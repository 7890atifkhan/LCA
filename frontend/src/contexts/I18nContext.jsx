import React, { createContext, useState } from 'react';

const translations = {
  en: {
    brand: 'Mine2Mind',
    home_title: 'AI-Powered LCA for Sustainable Metallurgy',
    get_started: 'Get Started',
    book_demo: 'Book a Demo',
  },
  es: {
    brand: 'Mine2Mind',
    home_title: 'LCA impulsado por IA para metalurgia sostenible',
    get_started: 'Comenzar',
    book_demo: 'Reservar demo',
  },
};

export const I18nContext = createContext({ t: translations.en, locale: 'en', setLocale: () => {} });

export function I18nProvider({ children }) {
  const [locale, setLocale] = useState('en');
  const t = translations[locale] || translations.en;
  return <I18nContext.Provider value={{ t, locale, setLocale }}>{children}</I18nContext.Provider>;
}
