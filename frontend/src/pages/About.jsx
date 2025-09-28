import React from 'react';
import '../components/styles.css';

export default function About() {
  return (
    <main className="page page--about">
      <section className="panel">
        <h2 className="panel__title">Our Mission</h2>
        <p className="panel__desc">We empower metallurgists and engineers with AI-driven LCA tools to design sustainable materials and processes.</p>
      </section>

      <section className="panel">
        <h2 className="panel__title">Team & Advisors</h2>
        <div className="team-grid">
          <div className="team-card">
            <div className="team-card__photo" />
            <h4 className="team-card__name">Lead, Product</h4>
            <p className="team-card__role">Sustainability & product</p>
          </div>

          <div className="team-card">
            <div className="team-card__photo" />
            <h4 className="team-card__name">Lead, Data Science</h4>
            <p className="team-card__role">AI & modelling</p>
          </div>
        </div>
      </section>
    </main>
  );
}
