import React from 'react'
import '../components/styles.css'

export default function Features() {
  return (
    <main className="page page--features">
      <section className="panel container">
        <h2 className="panel__title">Platform Features</h2>
        <p className="panel__desc">Powerful, data-driven insights and AI estimations to support sustainable decisions.</p>

        <div className="features">
          <div className="feature-card">
            <h3 className="feature-card__title">Data-driven Insights</h3>
            <p className="feature-card__desc">Explore robust datasets and visual analytics for material impacts.</p>
          </div>

          <div className="feature-card">
            <h3 className="feature-card__title">AI/ML Estimations</h3>
            <p className="feature-card__desc">Automatically fill missing process parameters with AI-powered predictions.</p>
          </div>

          <div className="feature-card">
            <h3 className="feature-card__title">Scenario Comparison</h3>
            <p className="feature-card__desc">Directly compare raw vs recycled scenarios and their environmental trade-offs.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
