'use client'
import { useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div style={{minHeight:'100vh',background:'#F5F5F2',display:'flex',alignItems:'center',justifyContent:'center',padding:'24px',fontFamily:'sans-serif'}}>
      <div style={{width:'100%',maxWidth:'380px'}}>
        <div style={{textAlign:'center',marginBottom:'32px'}}>
          <div style={{width:'52px',height:'52px',background:'#E1F5EE',borderRadius:'14px',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 14px',fontSize:'26px'}}>⛳</div>
          <h1 style={{fontSize:'24px',fontWeight:'700',color:'#1C1C1A',letterSpacing:'-.3px'}}>Golfing Bros</h1>
          <p style={{fontSize:'14px',color:'#6B6B66',marginTop:'4px'}}>Member Portal</p>
        </div>
        <div style={{background:'#fff',border:'1px solid #E8E8E2',borderRadius:'16px',padding:'28px'}}>
          <h2 style={{fontSize:'17px',fontWeight:'600',marginBottom:'20px'}}>Sign in</h2>
          <form onSubmit={handleLogin}>
            <div style={{marginBottom:'14px'}}>
              <label style={{display:'block',fontSize:'12px',fontWeight:'500',color:'#6B6B66',marginBottom:'5px'}}>Email</label>
              <input type="email" value={email} onChange={e=>setEmail(e.target.value)}
                placeholder="your@email.com" required
                style={{width:'100%',padding:'10px 12px',border:'1px solid #D0D0C8',borderRadius:'10px',fontSize:'14px',outline:'none',fontFamily:'sans-serif'}}/>
            </div>
            <div style={{marginBottom:'20px'}}>
              <label style={{display:'block',fontSize:'12px',fontWeight:'500',color:'#6B6B66',marginBottom:'5px'}}>Password</label>
              <input type="password" value={password} onChange={e=>setPassword(e.target.value)}
                placeholder="Password" required
                style={{width:'100%',padding:'10px 12px',border:'1px solid #D0D0C8',borderRadius:'10px',fontSize:'14px',outline:'none',fontFamily:'sans-serif'}}/>
            </div>
            {error && <p style={{fontSize:'13px',color:'#E24B4A',marginBottom:'14px'}}>{error}</p>}
            <button type="submit" disabled={loading}
              style={{width:'100%',padding:'11px',background:'#1D9E75',color:'#fff',border:'none',borderRadius:'10px',fontSize:'14px',fontWeight:'600',cursor:'pointer',fontFamily:'sans-serif'}}>
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
          <p style={{textAlign:'center',marginTop:'16px',fontSize:'13px',color:'#6B6B66'}}>
            No account?{' '}
            <Link href="/signup" style={{color:'#1D9E75',fontWeight:'500',textDecoration:'none'}}>Request to join →</Link>
          </p>
        </div>
      </div>
    </div>
  )
}