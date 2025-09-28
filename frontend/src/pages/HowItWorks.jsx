import React from 'react';
import '../components/styles.css';

export default function HowItWorks() {
  return (
    <main className="page page--how">
      <section className="panel">
        <h2 className="panel__title">How It Works</h2>
        <ol className="steps">
          <li className="step">
            <h4 className="step__title">1. Input Process Data</h4>
            <p className="step__desc">Provide raw vs recycled material shares, energy sources, transport, and end-of-life assumptions.</p>
          </li>
          <li className="step">
            <h4 className="step__title">2. AI Estimation</h4>
            <p className="step__desc">Our AI fills missing parameters using industry datasets and predictions.</p>
          </li>
          <li className="step">
            <h4 className="step__title">3. Automated LCA</h4>
            <p className="step__desc">The system computes cradle-to-gate indicators and produces visual dashboards.</p>
          </li>
          <li className="step">
            <h4 className="step__title">4. Export & Share</h4>
            <p className="step__desc">Download reports in PDF/CSV and share scenarios with stakeholders.</p>
          </li>
        </ol>
      </section>
    </main>
  );
}
