import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Tags } from 'lucide-react'
import { fetchBlogCategories, fetchBlogs, resolveMediaUrl } from '../services/api.js'
import useApiQuery from '../hooks/useApiQuery.js'
import { EmptyState, Pagination, SearchInput, SectionHeading, SkeletonCard, GlassCard } from '../components/UI.jsx'
import { starterBlogs } from '../data/portfolio.js'

const blogFallback = { blogs: starterBlogs, totalPages: 1 }
const categoryFallback = ['React', 'Career']

const BlogListPage = () => {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)

  const blogsRequest = useMemo(() => () => fetchBlogs({ search, category, page, limit: 6 }), [search, category, page])
  const categoriesRequest = useMemo(() => () => fetchBlogCategories(), [])
  const { data, loading } = useApiQuery(blogsRequest, blogFallback)
  const { data: categories = [] } = useApiQuery(categoriesRequest, categoryFallback)

  const blogs = data.blogs?.length ? data.blogs : starterBlogs

  return (
    <div className="section-shell space-y-8">
      <SectionHeading
        eyebrow="Blog"
        title="Featured thoughts and portfolio writing"
      />

      <div className="grid gap-4 lg:grid-cols-[1fr_auto_auto]">
        <SearchInput value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search blog posts" />
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-slate-100 outline-none"
        >
          <option value="">All categories</option>
          {categories.map((item) => (
            <option key={item} value={item} className="bg-slate-900">
              {item}
            </option>
          ))}
        </select>
        <div className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-slate-300">
          <Tags className="h-4 w-4" />
          {blogs.length} posts
        </div>
      </div>

      {loading ? (
        <div className="card-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : blogs.length ? (
        <div className="card-grid">
          {blogs.map((blog) => (
            <GlassCard key={blog._id} className="overflow-hidden p-0">
              <img src={resolveMediaUrl(blog.image)} alt={blog.title} className="h-48 w-full object-cover" />
              <div className="space-y-4 p-6">
                <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.24em] text-sky-400">
                  <span>{blog.category}</span>
                  {blog.featured ? <span className="text-fuchsia-300">Featured</span> : null}
                </div>
                <h3 className="text-xl font-semibold text-white">{blog.title}</h3>
                <p className="line-clamp-4 text-sm leading-7 text-slate-300">{blog.content}</p>
                <div className="flex flex-wrap gap-2">
                  {(blog.tags || []).map((tag) => (
                    <span key={tag} className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-200">
                      #{tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2 text-sm text-slate-400">
                    <CalendarDays className="h-4 w-4" />
                    {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : 'Starter content'}
                  </div>
                  <Link to={`/blog/${blog.slug}`} className="text-sm font-semibold text-sky-300 hover:text-sky-200">
                    Read more
                  </Link>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      ) : (
        <EmptyState title="No blog posts found" description="Try a different keyword or category to explore starter blog content." />
      )}

      <Pagination page={page} totalPages={data.totalPages || 1} onPageChange={setPage} />
    </div>
  )
}

export default BlogListPage