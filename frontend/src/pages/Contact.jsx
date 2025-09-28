import React, { useState } from 'react'
import '../components/styles.css'

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''});
  const [sent, setSent] = useState(false);

  async function handleSubmit(e){
    e.preventDefault();
    try{
      // Send to a backend endpoint if available; here we just simulate success
      await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form), headers: {'Content-Type':'application/json'} });
    }catch(e){
      // ignore
    }
    setSent(true);
  }

  return (
    <main className="page page--contact container">
      <section className="panel">
        <h2 className="panel__title">Contact Us</h2>
        <p className="panel__desc">Have questions or want a demo? Send us a message and we will reach out.</p>

        {sent ? (
          <div className="panel">
            <h3>Thanks — we'll be in touch</h3>
            <p className="small">You should receive a reply within 2 business days.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{maxWidth:640}}>
            <label className="small">Name</label>
            <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="input" />

            <label className="small" style={{marginTop:8}}>Email</label>
            <input value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="input" />

            <label className="small" style={{marginTop:8}}>Message</label>
            <textarea value={form.message} onChange={e=>setForm({...form,message:e.target.value})} className="input" rows={6} />

            <div style={{marginTop:12}}>
              <button className="lca-btn lca-btn--primary" type="submit">Send</button>
            </div>
          </form>
        )}
      </section>
    </main>
  )
}
