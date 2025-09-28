import React from 'react'
import '../components/styles.css'

export default function Demo(){
  return (
    <main className="page page--demo container">
      <section className="panel">
        <h2 className="panel__title">Demo Video</h2>
        <p className="panel__desc">Watch a short walkthrough of the platform and its interactive dashboards.</p>

        <div style={{borderRadius:12,overflow:'hidden',boxShadow:'0 10px 30px rgba(12,20,31,0.06)'}}>
          <iframe title="Demo" width="100%" height="420" srcDoc={`<style>body{margin:0}iframe{border:0}</style><div style="display:flex;align-items:center;justify-content:center;height:100%;background:linear-gradient(90deg,#e6fffa,#eff6ff);font-family:Inter,sans-serif;color:#0f172a"><div style="padding:28px;text-align:center"><h2>Placeholder Demo Video</h2><p style="color:#475569">Replace with an actual video or embed URL</p></div></div>`} />
        </div>
      </section>
    </main>
  )
}
