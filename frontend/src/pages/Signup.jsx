import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../components/styles.css'

export default function Signup(){
  const [form,setForm]=useState({email:'',password:''});
  const navigate = useNavigate();

  function handleSubmit(e){
    e.preventDefault();
    // Mock signup
    localStorage.setItem('mine2mind_user', JSON.stringify({email:form.email}));
    navigate('/dashboard');
  }

  return (
    <main className="page page--auth container">
      <section className="panel" style={{maxWidth:420,margin:'28px auto'}}>
        <h2 className="panel__title">Create account</h2>
        <form onSubmit={handleSubmit}>
          <label className="small">Email</label>
          <input className="input" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />

          <label className="small" style={{marginTop:8}}>Password</label>
          <input type="password" className="input" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />

          <div style={{marginTop:12}}>
            <button className="lca-btn lca-btn--primary" type="submit">Sign up</button>
          </div>
        </form>

        <p className="small" style={{marginTop:12}}>Already have an account? <a href="/login">Log in</a></p>
      </section>
    </main>
  )
}
