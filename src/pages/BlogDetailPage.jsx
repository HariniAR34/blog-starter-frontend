import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Tag } from 'lucide-react'
import { fetchBlogBySlug, resolveMediaUrl } from '../services/api.js'
import useApiQuery from '../hooks/useApiQuery.js'
import { GlassCard, SectionHeading, SkeletonCard } from '../components/UI.jsx'
import { starterBlogs } from '../data/portfolio.js'

const BlogDetailPage = () => {
  const { slug } = useParams()
  const fallbackBlog = starterBlogs.find((blog) => blog.slug === slug) || starterBlogs[0]
  const { data: blog = fallbackBlog, loading } = useApiQuery(() => fetchBlogBySlug(slug), fallbackBlog)

  return (
    <div className="section-shell space-y-8">
      <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-sky-300 hover:text-sky-200">
        <ArrowLeft className="h-4 w-4" />
        Back to blog
      </Link>

      {loading ? (
        <SkeletonCard className="mx-auto max-w-4xl" />
      ) : (
        <GlassCard className="mx-auto max-w-4xl overflow-hidden p-0">
          <img src={resolveMediaUrl(blog.image)} alt={blog.title} className="h-80 w-full object-cover" />
          <div className="space-y-6 p-8">
            <SectionHeading eyebrow={blog.category} title={blog.title} description={blog.content} />
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <CalendarDays className="h-4 w-4" />
                {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : 'Starter post'}
              </span>
              <span className="inline-flex items-center gap-2">
                <Tag className="h-4 w-4" />
                {(blog.tags || []).join(', ')}
              </span>
            </div>
            <article className="prose prose-invert max-w-none prose-p:text-slate-300 prose-headings:text-white prose-a:text-sky-300">
              <p>{blog.content}</p>
              <p>
                This template is designed to grow into a full content platform, so you can replace the starter copy with real articles without changing the page structure.
              </p>
            </article>
          </div>
        </GlassCard>
      )}
    </div>
  )
}

export default BlogDetailPage