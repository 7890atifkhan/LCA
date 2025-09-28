import React from 'react'
import '../components/styles.css'

export default function Solutions(){
  return (
    <main className="page page--solutions container">
      <section className="panel">
        <h2 className="panel__title">Solutions by Role</h2>
        <p className="panel__desc">Tailored benefits for different stakeholders in metallurgy and sustainability.</p>

        <div className="features">
          <div className="feature-card">
            <h3 className="feature-card__title">Metallurgists</h3>
            <p className="feature-card__desc">Process-level insights to reduce emissions and material losses.</p>
          </div>

          <div className="feature-card">
            <h3 className="feature-card__title">Engineers</h3>
            <p className="feature-card__desc">Design alternatives and compare energy profiles across scenarios.</p>
          </div>

          <div className="feature-card">
            <h3 className="feature-card__title">Decision-makers</h3>
            <p className="feature-card__desc">High-level reports and exports for planning and procurement.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
