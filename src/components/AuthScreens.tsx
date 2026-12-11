'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase'
import type { Role } from '@/lib/model'

export function AuthScreen({path,onLoginAction}:{path:string;onLoginAction:(role:Role)=>void}) {
  const [show,setShow]=useState(false)
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [name,setName]=useState('')
  const [error,setError]=useState('')
  const [busy,setBusy]=useState(false)
  const [message,setMessage]=useState('')
  const register=path==='/register', forgot=path==='/forgot-password'

  async function submit(e:FormEvent) {
    e.preventDefault(); setError(''); setMessage(''); setBusy(true)
    try {
      if(forgot) {
        if(!email.includes('@')) throw new Error('Enter a valid email address.')
        const {error}=await supabase.auth.resetPasswordForEmail(email,{redirectTo:`${window.location.origin}/reset-password`})
        if(error) throw error
        setMessage('If an account exists for this email, password reset instructions are on their way.')
        return
      }
      if(register) {
        if(name.trim().length<2) throw new Error('Enter your full name.')
        if(password.length<8) throw new Error('Use a password with at least 8 characters.')
        const {data,error}=await supabase.auth.signUp({email,password,options:{data:{full_name:name.trim()},emailRedirectTo:`${window.location.origin}/login`}})
        if(error) throw error
        if(data.session){onLoginAction(data.user?.app_metadata?.role==='admin'?'Admin':'User')}
        else setMessage('Check your inbox to confirm your email, then sign in.')
        return
      }
      if(!email.includes('@')) throw new Error('Enter a valid email address.')
      const {data,error}=await supabase.auth.signInWithPassword({email,password})
      if(error) throw error
      onLoginAction(data.user?.app_metadata?.role==='admin'?'Admin':'User')
    } catch(e) { setError(e instanceof Error?e.message:'Authentication failed. Please try again.') }
    finally { setBusy(false) }
  }

  return <main className="auth-wrap"><section className="auth-card"><div className="brand auth-brand"><span className="brand-mark"><MessageCircle size={17}/></span><span>Complaint<span style={{color:'#5149d8'}}>Flow</span></span></div><h1 className="auth-title">{forgot?'Reset your password':register?'Create your account':'Sign in to ComplaintFlow'}</h1><p className="auth-sub">{forgot?'We’ll send a secure password reset link to your email.':register?'Register with your campus email to get started.':'Use your email and password to access your campus service desk.'}</p><form className="auth-form" onSubmit={submit}>{register&&<label className="field"><span className="label">Full name</span><input className="input" autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required/></label>}<label className="field"><span className="label">Email address</span><input className="input" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@campus.edu" required/></label>{!forgot&&<label className="field"><span className="label">Password</span><div style={{display:'flex',gap:7}}><input className="input" type={show?'text':'password'} autoComplete={register?'new-password':'current-password'} minLength={register?8:1} value={password} onChange={e=>setPassword(e.target.value)} required/><button className="button secondary" type="button" onClick={()=>setShow(!show)}>{show?'Hide':'Show'}</button></div></label>}{error&&<div role="alert" style={{color:'#c74444',fontSize:11}}>{error}</div>}{message&&<div role="status" style={{color:'#16845e',fontSize:11,background:'#eaf8f1',padding:10,borderRadius:8}}>{message}</div>}<button className="button full" type="submit" disabled={busy}>{busy?'Please wait…':forgot?'Send reset link':register?'Create account':'Sign in'} {!busy&&<ArrowRight size={14}/>}</button></form><div className="auth-footer">{!register&&!forgot&&<div style={{marginBottom:12,display:'flex',justifyContent:'flex-end'}}><Link href="/forgot-password" style={{color:'#5149d8'}}>Forgot password?</Link></div>}{register?'Already registered? ':forgot?'Remember your password? ':'New to ComplaintFlow? '}<Link href={register||forgot?'/login':'/register'} style={{color:'#5149d8',fontWeight:700}}>{register||forgot?'Sign in':'Create an account'}</Link></div></section></main>
}

export function ResetPasswordScreen(){
  const [password,setPassword]=useState('');const [confirm,setConfirm]=useState('');const [error,setError]=useState('');const [busy,setBusy]=useState(false);const [done,setDone]=useState(false)
  async function submit(e:FormEvent){e.preventDefault();setError('');if(password.length<8)return setError('Use a password with at least 8 characters.');if(password!==confirm)return setError('The passwords do not match.');setBusy(true);try{const {error}=await supabase.auth.updateUser({password});if(error)throw error;setDone(true);toast.success('Password updated successfully.')}catch(e){setError(e instanceof Error?e.message:'Could not update your password.')}finally{setBusy(false)}}
  return <main className="auth-wrap"><section className="auth-card"><div className="brand auth-brand"><span className="brand-mark"><MessageCircle size={17}/></span><span>Complaint<span style={{color:'#5149d8'}}>Flow</span></span></div><h1 className="auth-title">Choose a new password</h1><p className="auth-sub">Set a new password for your ComplaintFlow account.</p>{done?<div style={{textAlign:'center',fontSize:12,color:'#16845e'}}>Your password was updated. <Link href="/login">Sign in</Link></div>:<form className="auth-form" onSubmit={submit}><label className="field"><span className="label">New password</span><input className="input" type="password" autoComplete="new-password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><label className="field"><span className="label">Confirm password</span><input className="input" type="password" autoComplete="new-password" value={confirm} onChange={e=>setConfirm(e.target.value)} required/></label>{error&&<div role="alert" style={{color:'#c74444',fontSize:11}}>{error}</div>}<button className="button full" type="submit" disabled={busy}>{busy?'Updating…':'Update password'}</button></form>}</section></main>
}
