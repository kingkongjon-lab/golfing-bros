'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import Link from 'next/link'

export default function SignupPage() {
  const [form, setForm] = useState({ name:'', email:'', password:'', club:'', handicap:'18.0' })
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const supabase = createClient()

  function set(field: string, value: string) {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')

    // 1. Create auth user
    const { data, error: authErr } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
    })
    if (authErr) { setError(authErr.message); setLoading(false); return }

    // 2. Insert member record
    const { error: dbErr } = await supabase.from('members').insert({
      id: data.user?.id,
      name: form.name,
      email: form.email,
      club: form.club,
      handicap_index: parseFloat(form.handicap) || 18.0,
      role: 'member',
      status: 'pending',
    })
    if (dbErr) { setError(dbErr.message); setLoading(false); return }

    setDone(true)
    setLoading(false)
  }

  if (done) return (
    <div style={{minHeight:'100vh',background:'#F5F5F2',display:'flex',alignItems:'center',justifyContent:'center',padding:'24px',fontFamily:'sans-serif'}}>
      <div style={{textAlign:'center',maxWidth:'340px'}}>
        <div style={{fontSize:'48px',marginBottom:'16px'}}>✅</div>
        <h2 style={{fontSize:'20px',fontWeight:'700',marginBottom:'8px'}}>Request submitted!</h2>
        <p style={{fontSize:'14px',color:'#6B6B66',lineHeight:'1.6',marginBottom:'20px'}}>An organiser will review and approve your account. You'll get an email once you're in.</p>
        <Link href="/login" style={{color:'#1D9E75',fontWeight:'500',textDecoration:'none',fontSize:'14px'}}>← Back to sign in</Link>
      </div>
    </div>
  )

  return (
    <div style={{minHeight:'100vh',background:'#F5F5F2',display:'flex',alignItems:'center',justifyContent:'center',padding:'24px',fontFamily:'sans-serif'}}>
      <div style={{width:'100%',maxWidth:'400px'}}>
        <div style={{textAlign:'center',marginBottom:'28px'}}>
          <div style={{width:'52px',height:'52px',background:'#E1F5EE',borderRadius:'14px',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px',fontSize:'26px'}}>⛳</div>
          <h1 style={{fontSize:'22px',fontWeight:'700',color:'#1C1C1A'}}>Join Golfing Bros</h1>
        </div>
        <div style={{background:'#fff',border:'1px solid #E8E8E2',borderRadius:'16px',padding:'28px'}}>
          <form onSubmit={handleSignup}>
            {[
              {label:'Full name *',field:'name',type:'text',placeholder:'Your name'},
              {label:'Email *',field:'email',type:'email',placeholder:'your@email.com'},
              {label:'Password *',field:'password',type:'password',placeholder:'Min 6 characters'},
              {label:'Home club',field:'club',type:'text',placeholder:'e.g. Sentosa GC'},
              {label:'Handicap index',field:'handicap',type:'number',placeholder:'18.0'},
            ].map(({label,field,type,placeholder})=>(
              <div key={field} style={{marginBottom:'14px'}}>
                <label style={{display:'block',fontSize:'12px',fontWeight:'500',color:'#6B6B66',marginBottom:'5px'}}>{label}</label>
                <input type={type} value={form[field as keyof typeof form]}
                  onChange={e=>set(field,e.target.value)}
                  placeholder={placeholder}
                  required={label.includes('*')}
                  style={{width:'100%',padding:'10px 12px',border:'1px solid #D0D0C8',borderRadius:'10px',fontSize:'14px',outline:'none',fontFamily:'sans-serif'}}/>
              </div>
            ))}
            {error && <p style={{fontSize:'13px',color:'#E24B4A',marginBottom:'14px'}}>{error}</p>}
            <button type="submit" disabled={loading}
              style={{width:'100%',padding:'11px',background:'#1D9E75',color:'#fff',border:'none',borderRadius:'10px',fontSize:'14px',fontWeight:'600',cursor:'pointer',fontFamily:'sans-serif'}}>
              {loading ? 'Submitting...' : 'Request membership'}
            </button>
          </form>
          <p style={{textAlign:'center',marginTop:'16px',fontSize:'13px',color:'#6B6B66'}}>
            Already a member?{' '}
            <Link href="/login" style={{color:'#1D9E75',fontWeight:'500',textDecoration:'none'}}>Sign in →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}