import { useMemo, useState } from 'react'
import { ExternalLink, Github } from 'lucide-react'
import { motion } from 'framer-motion'
import { fetchProjects } from '../services/api.js'
import { resolveMediaUrl } from '../services/api.js'
import useApiQuery from '../hooks/useApiQuery.js'
import { EmptyState, Pagination, SearchInput, SectionHeading, SkeletonCard } from '../components/UI.jsx'
import { starterProjects } from '../data/portfolio.js'

const projectFallback = { projects: starterProjects, totalPages: 1 }

const ProjectsPage = () => {
  const [search, setSearch] = useState('')
  const [tech, setTech] = useState('')
  const [page, setPage] = useState(1)

  const request = useMemo(() => () => fetchProjects({ search, tech, page, limit: 6 }), [search, tech, page])
  const { data, loading } = useApiQuery(request, projectFallback)
  const projects = data.projects?.length ? data.projects : starterProjects

  const technologies = useMemo(() => [...new Set(projects.flatMap((project) => project.technologies || []))], [projects])

  return (
    <div className="section-shell space-y-8">
      <SectionHeading
        eyebrow="Projects"
        title="Dynamic projects pulled from MongoDB"
      />

      <div className="grid gap-4 md:grid-cols-[1fr_auto]">
        <SearchInput value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search projects by name or description" />
        <select
          value={tech}
          onChange={(event) => setTech(event.target.value)}
          className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-slate-100 outline-none"
        >
          <option value="">All technologies</option>
          {technologies.map((item) => (
            <option key={item} value={item} className="bg-slate-900">
              {item}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="card-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : projects.length ? (
        <div className="card-grid">
          {projects.map((project) => (
            <motion.article key={project._id} whileHover={{ y: -6 }} className="glass-card overflow-hidden rounded-3xl">
              <img src={resolveMediaUrl(project.image)} alt={project.title} className="h-48 w-full object-cover" />
              <div className="space-y-4 p-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.26em] text-sky-400">{project.featured ? 'Featured Project' : 'Project'}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
                </div>
                <p className="text-sm leading-7 text-slate-300">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {(project.technologies || []).map((item) => (
                    <span key={item} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  {project.githubLink ? (
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                      <Github className="h-4 w-4" />
                      GitHub
                    </a>
                  ) : null}
                  {project.liveLink ? (
                    <a href={project.liveLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:bg-white/10">
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <EmptyState title="No projects match your search" description="Clear the search or change the technology filter to discover more starter content." />
      )}

      <Pagination page={page} totalPages={data.totalPages || 1} onPageChange={setPage} />
    </div>
  )
}

export default ProjectsPage