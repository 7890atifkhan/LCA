import React from 'react';
import '../components/styles.css';
import LandingHero from '../components/LandingHero';

export default function Home() {
  return (
    <main className="page page--home">
      <LandingHero />

      <section className="panel">
        <h2 className="panel__title">Why Mine2Mind</h2>
        <div className="features">
          <div className="feature-card">
            <h3 className="feature-card__title">Environmental Insights</h3>
            <p className="feature-card__desc">Quantify emissions across material life-cycles to support low-carbon design.</p>
          </div>
          <div className="feature-card">
            <h3 className="feature-card__title">AI-Powered Estimation</h3>
            <p className="feature-card__desc">Fill gaps in missing data using trained models and intelligent defaults.</p>
          </div>
          <div className="feature-card">
            <h3 className="feature-card__title">Scenario Comparison</h3>
            <p className="feature-card__desc">Compare raw vs recycled flows to measure trade-offs and savings.</p>
          </div>
        </div>
      </section>

      <section className="panel panel--muted">
        <h2 className="panel__title">Get a Demo</h2>
        <p className="panel__desc">Try the interactive dashboard to explore a quick demo report and exports.</p>
      </section>
    </main>
  );
}
