import React from 'react'
import '../components/styles.css'

const posts = [
  { id: 1, title: 'Why LCA Matters for Metallurgy', excerpt: 'Introduction to life cycle thinking and metal production impacts.' },
  { id: 2, title: 'Recycled vs Raw: Comparing Impacts', excerpt: 'A primer on material flows and the circular economy.' },
]

export default function Blog(){
  return (
    <main className="page page--blog container">
      <section className="panel">
        <h2 className="panel__title">Resources & Articles</h2>
        <p className="panel__desc">Educational content on LCA, sustainable metallurgy, and circular economy.</p>

        <div style={{display:'grid',gap:12}}>
          {posts.map(p => (
            <article key={p.id} className="feature-card">
              <h3 className="feature-card__title">{p.title}</h3>
              <p className="feature-card__desc">{p.excerpt}</p>
              <a className="small" href="#">Read more →</a>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
