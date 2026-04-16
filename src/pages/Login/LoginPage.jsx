import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'

const ROLES = [
  { id: 'moke',       icon: 'fa-user-shield', label: 'MokéMoké' },
  { id: 'partenaire', icon: 'fa-store',        label: 'Partenaire' },
  { id: 'banque',     icon: 'fa-university',   label: 'Banque' },
]

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState('moke')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [code2fa, setCode2fa] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    login(selectedRole, username || 'Admin')
    navigate('/backoffice/dashboard')
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem', background: 'var(--canvas)' }}>
      <div style={{ background: '#fff', padding: '2rem', borderRadius: '1.5rem', boxShadow: '0 20px 60px rgba(0,0,0,.1)', width: '100%', maxWidth: 420, borderTop: '8px solid var(--brand)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--brand)', letterSpacing: '-.5px' }}>mokémoké</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '.75rem', textTransform: 'uppercase', letterSpacing: '.15em', marginTop: '.5rem' }}>
            Plateforme de Facilitation de Crédit
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
          {ROLES.map(r => (
            <button
              key={r.id}
              type="button"
              onClick={() => setSelectedRole(r.id)}
              style={{
                width: 80, height: 80,
                border: `2px solid ${selectedRole === r.id ? 'var(--brand)' : '#e2e8f0'}`,
                borderRadius: '1rem', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: '.5rem', cursor: 'pointer',
                background: selectedRole === r.id ? 'rgba(67,67,143,.06)' : '#fff',
                transition: 'all .18s',
              }}
            >
              <i
                className={`fas ${r.icon}`}
                style={{ fontSize: '1.2rem', color: selectedRole === r.id ? 'var(--brand)' : 'var(--text-muted)' }}
              />
              <span style={{
                fontSize: '.625rem', fontWeight: 700,
                color: selectedRole === r.id ? 'var(--brand)' : 'var(--text-muted)',
                textTransform: 'uppercase', letterSpacing: '.05em'
              }}>{r.label}</span>
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '.625rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '.25rem' }}>
              Username
            </label>
            <input
              className="fi"
              type="text"
              placeholder="Entrez votre identifiant"
              value={username}
              onChange={e => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '.625rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '.25rem' }}>
              Mot de passe
            </label>
            <input
              className="fi"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          <div style={{ background: 'rgba(67,67,143,.06)', padding: '1rem', borderRadius: '.75rem', border: '1px solid rgba(67,67,143,.12)' }}>
            <label style={{ display: 'block', textAlign: 'center', fontSize: '.625rem', fontWeight: 700, color: 'var(--brand)', textTransform: 'uppercase', letterSpacing: '.1em', marginBottom: '.5rem' }}>
              Code de Sécurité (2FA)
            </label>
            <input
              className="fi"
              type="text"
              maxLength={6}
              placeholder="000000"
              value={code2fa}
              onChange={e => setCode2fa(e.target.value)}
              style={{ textAlign: 'center', letterSpacing: '.5em', fontSize: '1.2rem' }}
            />
          </div>
          <button type="submit" className="sub-btn" style={{ marginBottom: 0, marginTop: '.5rem' }}>
            Connexion
          </button>
        </form>
      </div>
    </div>
  )
}
