import { Database, FileText, FolderKanban, Mail, School } from 'lucide-react'
import useApiQuery from '../../hooks/useApiQuery.js'
import { fetchDashboardStats } from '../../services/api.js'
import { SectionHeading, StatCard, GlassCard } from '../../components/UI.jsx'

const dashboardFallback = {
  blogs: 0,
  projects: 0,
  messages: 0,
  unreadMessages: 0,
  certificates: 0,
}

const DashboardPage = () => {
  const { data = dashboardFallback, loading } = useApiQuery(fetchDashboardStats, dashboardFallback)

  return (
    <div className="section-shell space-y-8">
      <SectionHeading
        eyebrow="Dashboard"
        title="Portfolio control center"
        description="Track content volume, unread contact messages, and how much content is ready for visitors."
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <StatCard label="Blogs" value={data.blogs} icon={FileText} />
        <StatCard label="Projects" value={data.projects} icon={FolderKanban} />
        <StatCard label="Messages" value={data.messages} icon={Mail} />
        <StatCard label="Unread" value={data.unreadMessages} icon={Database} />
        <StatCard label="Certificates" value={data.certificates} icon={School} />
      </div>

      <GlassCard>
        <h3 className="text-xl font-semibold text-white">Admin quick note</h3>
        <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-300">
          This starter keeps the dashboard lightweight so you can expand it later with charts, recent activity, and moderation workflows without changing the core auth model.
        </p>
      </GlassCard>
      {loading ? <div className="text-sm text-slate-400">Refreshing stats...</div> : null}
    </div>
  )
}

export default DashboardPage