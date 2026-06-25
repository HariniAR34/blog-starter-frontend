import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { GlassCard, SectionHeading } from '../components/UI.jsx'

const LoginPage = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      setLoading(true)
      await login(form)
      navigate(location.state?.from || '/admin', { replace: true })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="section-shell grid place-items-center py-16">
      <GlassCard className="w-full max-w-md">
        <SectionHeading
          eyebrow="Admin Login"
          title="JWT protected dashboard"
        />

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <input
            type="email"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            placeholder="Email"
            className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
          />
          <input
            type="password"
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            placeholder="Password"
            className="w-full rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-slate-100 outline-none placeholder:text-slate-500 focus:border-sky-400"
          />
          <button type="submit" disabled={loading} className="rounded-full bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-70">
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
      </GlassCard>
    </div>
  )
}

export default LoginPage