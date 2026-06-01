'use client'
import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
  const [member, setMember] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    async function load() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) { router.push('/login'); return }
      const { data } = await supabase
        .from('members')
        .select('*')
        .eq('id', user.id)
        .single()
      if (!data || data.status !== 'active') {
        router.push('/login')
        return
      }
      setMember(data)
      setLoading(false)
    }
    load()
  }, [])

  async function signOut() {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (loading) return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'sans-serif',color:'#6B6B66'}}>
      Loading...
    </div>
  )

  return (
    <div style={{minHeight:'100vh',background:'#F5F5F2',fontFamily:'sans-serif',padding:'32px 24px'}}>
      <div style={{maxWidth:'480px',margin:'0 auto'}}>
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:'24px'}}>
          <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
            <div style={{width:'30px',height:'30px',background:'#E1F5EE',borderRadius:'8px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'16px'}}>⛳</div>
            <span style={{fontSize:'16px',fontWeight:'700'}}>Golfing Bros</span>
          </div>
          <button onClick={signOut} style={{fontSize:'13px',padding:'6px 14px',border:'1px solid #E8E8E2',borderRadius:'8px',background:'transparent',cursor:'pointer',fontFamily:'sans-serif'}}>
            Sign out
          </button>
        </div>
        <div style={{background:'linear-gradient(135deg,#085041,#1D9E75)',borderRadius:'16px',padding:'20px',color:'#fff',marginBottom:'16px'}}>
          <div style={{fontSize:'13px',opacity:.7,marginBottom:'4px'}}>Welcome back,</div>
          <div style={{fontSize:'22px',fontWeight:'700'}}>{member.name} 👋</div>
          <div style={{fontSize:'13px',opacity:.7,marginTop:'4px'}}>{member.club} · HCP {member.handicap_index}</div>
        </div>
        <div style={{background:'#fff',border:'1px solid #E8E8E2',borderRadius:'14px',padding:'16px',color:'#6B6B66',fontSize:'14px',textAlign:'center'}}>
          🚧 More pages coming soon — events, handicap, messages and more will be wired up next.
        </div>
      </div>
    </div>
  )
}