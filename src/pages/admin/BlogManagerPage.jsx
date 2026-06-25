import AdminEntityManager from '../../components/AdminEntityManager.jsx'
import { createBlog, deleteBlog, fetchBlogs, updateBlog } from '../../services/api.js'

const initialValues = {
  title: '',
  content: '',
  image: '',
  category: 'General',
  tags: '',
  featured: false,
}

const fields = [
  { name: 'title', label: 'Title' },
  { name: 'category', label: 'Category' },
  { name: 'tags', label: 'Tags (comma separated)' },
  { name: 'content', label: 'Content', type: 'textarea', span: 2, rows: 8 },
  { name: 'image', label: 'Blog Image', type: 'file' },
  { name: 'featured', label: 'Featured', type: 'checkbox', helper: 'Show this post on the home page and featured section' },
]

const BlogManagerPage = () => (
  <AdminEntityManager
    title="Blogs"
    description="Create, edit, and delete blog posts with image upload, categories, tags, and featured content control."
    fields={fields}
    initialValues={initialValues}
    loadItems={() => fetchBlogs({ limit: 100 })}
    onCreate={createBlog}
    onUpdate={updateBlog}
    onDelete={deleteBlog}
    renderPreview={(item) => <div className="rounded-2xl bg-white/5 p-3 text-xs text-slate-300">{item.category}</div>}
  />
)

export default BlogManagerPage