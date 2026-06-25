import { useEffect, useMemo, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { BriefcaseBusiness, FolderKanban, GraduationCap, Home, Menu, MessageSquareText, Newspaper, ShieldCheck, Sparkles, X } from 'lucide-react'
import { useAuth } from '../context/AuthContext.jsx'

const publicLinks = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/about', label: 'About', icon: GraduationCap },
  { to: '/skills', label: 'Skills', icon: Sparkles },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/blog', label: 'Blog', icon: Newspaper },
  { to: '/certificates', label: 'Certificates', icon: BriefcaseBusiness },
  { to: '/contact', label: 'Contact', icon: MessageSquareText },
]

const adminLinks = [
  { to: '/admin', label: 'Dashboard', icon: ShieldCheck },
  { to: '/admin/blogs', label: 'Blogs', icon: Newspaper },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/certificates', label: 'Certificates', icon: BriefcaseBusiness },
  { to: '/admin/messages', label: 'Messages', icon: MessageSquareText },
]

const linkClass = ({ isActive }) =>
  `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition ${isActive ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`

export const PublicLayout = () => {
  const [open, setOpen] = useState(false)
  const { user, logout } = useAuth()

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
        <div className="section-shell py-4">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="text-lg font-bold tracking-tight text-white">
              Developer <span className="text-sky-400">Portfolio</span>
            </Link>

            <nav className="hidden items-center gap-2 lg:flex">
              {publicLinks.map(({ to, label }) => (
                <NavLink key={label} to={to} className={linkClass}>
                  {label}
                </NavLink>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              {user ? (
                <>
                  <Link to="/admin" className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                    Admin
                  </Link>
                  <button type="button" onClick={logout} className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                  Login
                </Link>
              )}
            </div>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-100 lg:hidden"
              onClick={() => setOpen((current) => !current)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {open ? (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-3xl border border-white/10 bg-slate-900/80 p-4 lg:hidden">
              <div className="grid gap-2">
                {publicLinks.map(({ to, label }) => (
                  <NavLink key={label} to={to} onClick={() => setOpen(false)} className={linkClass}>
                    {label}
                  </NavLink>
                ))}
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  {user ? (
                    <>
                      <Link to="/admin" onClick={() => setOpen(false)} className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                        Admin
                      </Link>
                      <button type="button" onClick={logout} className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                        Logout
                      </button>
                    </>
                  ) : (
                    <Link to="/login" onClick={() => setOpen(false)} className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                      Login
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          ) : null}
        </div>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="border-t border-white/10 bg-black/10">
        <div className="section-shell py-8 text-sm text-slate-400">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p>Blog Starter Portfolio</p>
            <p>Copyright &copy;developerharini. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export const AdminLayout = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!user) {
      navigate('/login', { replace: true })
    }
  }, [user, navigate])

  const sidebar = useMemo(
    () => (
      <aside className="glass-card flex h-full flex-col rounded-none border-l-0 border-y-0 border-r border-white/10 bg-slate-950/80 p-4 lg:w-72">
        <div className="mb-6 flex items-center justify-between lg:block">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-sky-400">Admin</p>
            <h1 className="mt-2 text-xl font-bold text-white">Dashboard</h1>
          </div>
          <button type="button" onClick={() => setOpen(false)} className="rounded-full border border-white/15 p-2 text-slate-200 lg:hidden">
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="grid gap-2">
          {adminLinks.map(({ to, label, icon: Icon }) => (
            <NavLink key={label} to={to} end={to === '/admin'} className={linkClass} onClick={() => setOpen(false)}>
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-4">
          <p className="text-sm font-semibold text-white">{user?.name}</p>
          <p className="mt-1 text-xs text-slate-400">{user?.email}</p>
          <button
            type="button"
            onClick={logout}
            className="mt-4 w-full rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
          >
            Logout
          </button>
        </div>
      </aside>
    ),
    [logout, user]
  )

  return (
    <div className="min-h-screen bg-(--bg) text-(--text) lg:flex">
      <div className="hidden lg:block">{sidebar}</div>

      {open ? <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setOpen(false)} aria-hidden="true" /> : null}

      <div className={`fixed left-0 top-0 z-50 h-full w-80 transform transition duration-300 lg:hidden ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        {sidebar}
      </div>

      <div className="flex-1">
        <div className="sticky top-0 z-30 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between px-4 py-4">
            <button type="button" onClick={() => setOpen(true)} className="rounded-full border border-white/15 bg-white/5 p-2 text-slate-100">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
        <Outlet />
      </div>
    </div>
  )
}