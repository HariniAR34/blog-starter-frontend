import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail, Search } from 'lucide-react'

export const SectionHeading = ({ eyebrow, title, description, align = 'left' }) => (
  <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
    {eyebrow ? <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-sky-400">{eyebrow}</p> : null}
    <h2 className="text-3xl font-bold tracking-tight text-slate-100 sm:text-4xl">{title}</h2>
    {description ? <p className="mt-4 text-base leading-7 text-slate-300">{description}</p> : null}
  </div>
)

export const GlassCard = ({ children, className = '' }) => (
  <motion.div
    whileHover={{ y: -4 }}
    className={`glass-card rounded-3xl p-6 ${className}`.trim()}
  >
    {children}
  </motion.div>
)

export const CTAButton = ({ to, href, children, variant = 'primary', className = '' }) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-200'
  const styles =
    variant === 'primary'
      ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25 hover:bg-sky-400'
      : 'border border-white/15 bg-white/5 text-slate-100 hover:bg-white/10'
  const content = (
    <span className={`${base} ${styles} ${className}`.trim()}>
      {children}
      <ArrowRight className="h-4 w-4" />
    </span>
  )

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer">
        {content}
      </a>
    )
  }

  return <Link to={to}>{content}</Link>
}

export const SocialLinks = ({ links = [] }) => (
  <div className="flex flex-wrap gap-3">
    {links.map((link) => {
      const Icon = link.label === 'GitHub' ? Github : link.label === 'LinkedIn' ? Linkedin : Mail
      return (
        <a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
        >
          <Icon className="h-4 w-4" />
          {link.label}
        </a>
      )
    })}
  </div>
)

export const SearchInput = ({ value, onChange, placeholder = 'Search...' }) => (
  <label className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-slate-300">
    <Search className="h-4 w-4" />
    <input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full bg-transparent outline-none placeholder:text-slate-400"
    />
  </label>
)

export const Pagination = ({ page, totalPages = 1, onPageChange }) => {
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
      >
        Prev
      </button>
      {Array.from({ length: totalPages }, (_value, index) => (
        <button
          key={index + 1}
          type="button"
          onClick={() => onPageChange(index + 1)}
          className={`h-10 w-10 rounded-full text-sm transition ${page === index + 1 ? 'bg-sky-500 text-white' : 'border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'}`}
        >
          {index + 1}
        </button>
      ))}
      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10"
      >
        Next
      </button>
    </div>
  )
}

export const SkeletonCard = ({ className = '' }) => (
  <div className={`animate-pulse rounded-3xl border border-white/10 bg-white/5 p-6 ${className}`.trim()}>
    <div className="h-40 rounded-2xl bg-white/10" />
    <div className="mt-5 h-4 w-2/3 rounded-full bg-white/10" />
    <div className="mt-3 h-3 w-full rounded-full bg-white/10" />
    <div className="mt-2 h-3 w-5/6 rounded-full bg-white/10" />
  </div>
)

export const StatCard = ({ label, value, icon: Icon }) => (
  <GlassCard className="flex items-center gap-4">
    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-300">
      <Icon className="h-6 w-6" />
    </div>
    <div>
      <p className="text-2xl font-bold text-slate-100">{value}</p>
      <p className="text-sm text-slate-300">{label}</p>
    </div>
  </GlassCard>
)

export const SkillBar = ({ label, value }) => (
  <div className="space-y-2">
    <div className="flex items-center justify-between text-sm text-slate-300">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-3 overflow-hidden rounded-full bg-white/10">
      <div className="h-full rounded-full bg-linear-to-r from-sky-400 to-fuchsia-500" style={{ width: `${value}%` }} />
    </div>
  </div>
)

export const EmptyState = ({ title, description }) => (
  <div className="rounded-3xl border border-dashed border-white/15 bg-white/5 p-10 text-center text-slate-300">
    <p className="text-lg font-semibold text-slate-100">{title}</p>
    <p className="mt-2 text-sm leading-7">{description}</p>
  </div>
)