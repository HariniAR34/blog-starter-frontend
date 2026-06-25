import AdminEntityManager from '../../components/AdminEntityManager.jsx'
import { createProject, deleteProject, fetchProjects, updateProject } from '../../services/api.js'

const initialValues = {
  title: '',
  description: '',
  image: '',
  technologies: '',
  githubLink: '',
  liveLink: '',
  featured: false,
}

const fields = [
  { name: 'title', label: 'Title' },
  { name: 'technologies', label: 'Technologies (comma separated)' },
  { name: 'githubLink', label: 'GitHub Link' },
  { name: 'liveLink', label: 'Live Link' },
  { name: 'description', label: 'Description', type: 'textarea', span: 2, rows: 8 },
  { name: 'image', label: 'Project Image', type: 'file' },
  { name: 'featured', label: 'Featured', type: 'checkbox', helper: 'Highlight this project on the home page' },
]

const ProjectManagerPage = () => (
  <AdminEntityManager
    title="Projects"
    description="Manage portfolio projects with images, technology stacks, live links, and GitHub references."
    fields={fields}
    initialValues={initialValues}
    loadItems={() => fetchProjects({ limit: 100 })}
    onCreate={createProject}
    onUpdate={updateProject}
    onDelete={deleteProject}
    renderPreview={(item) => (
      <div className="rounded-2xl bg-white/5 p-3 text-xs text-slate-300">{(item.technologies || []).join(' · ')}</div>
    )}
  />
)

export default ProjectManagerPage