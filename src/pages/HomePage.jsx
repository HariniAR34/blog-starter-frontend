import { motion } from 'framer-motion'
import { Download, Rocket, Star, Users } from 'lucide-react'
import useTypingEffect from '../hooks/useTypingEffect.js'
import { CTAButton, GlassCard, SectionHeading, SocialLinks, StatCard } from '../components/UI.jsx'
import { profile, starterBlogs, starterProjects } from '../data/portfolio.js'
import { Link } from 'react-router-dom'

const stats = [
  { label: 'Projects Shipped', value: '08+', icon: Rocket },
  { label: 'Blogs Written', value: '6+', icon: Star },
  { label: 'Tech Stack Areas', value: '05+', icon: Users },
]

const HomePage = () => {
  const typingText = useTypingEffect(profile.typingPhrases)

  return (
    <div>
      <section className="section-shell grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:py-16">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
          <p className="inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm font-medium text-sky-300">
         Blog Starter Portfolio
          </p>
          <div className="space-y-4">
            <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I’m <span className="text-gradient">{profile.name}</span>
            </h1>
            <p className="text-xl font-semibold text-slate-200 sm:text-2xl">{profile.role}</p>
            <p className="max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">{profile.intro}</p>
            <p className="text-lg font-semibold text-sky-300">{typingText || 'Building modern MERN applications.'}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <CTAButton to="/contact">Hire Me</CTAButton>
            <CTAButton to="/projects" variant="secondary">View Projects</CTAButton>
          </div>

          <SocialLinks links={profile.socialLinks} />
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} className="relative">
          <div className="absolute -inset-6 rounded-4xl bg-linear-to-br from-sky-500/20 via-transparent to-fuchsia-500/20 blur-3xl" />
          <GlassCard className="relative overflow-hidden p-0">
            <div className="aspect-4/5 overflow-hidden">
              <img src={profile.profileImage} alt="Profile" className="h-full w-full object-cover" />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-950 via-slate-950/60 to-transparent p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-black">Open to opportunities</p>
              <p className="mt-2 text-2xl font-bold text-white">Fresher Full Stack Developer</p>
            </div>
          </GlassCard>
        </motion.div>
      </section>

      <section className="section-shell grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <StatCard key={stat.label} label={stat.label} value={stat.value} icon={stat.icon} />
        ))}
      </section>

      <section className="section-shell grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Featured Projects"
            title="Builds that show full stack thinking"
          />
          <div className="grid gap-4">
            {starterProjects.slice(0, 2).map((project) => (
              <GlassCard key={project._id} className="flex flex-col gap-4 md:flex-row">
                <img src={project.image} alt={project.title} className="h-44 w-full rounded-2xl object-cover md:w-44" />
                <div className="flex-1">
                  <p className="text-sm uppercase tracking-[0.24em] text-sky-400">Featured Project</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
                  <Link to="/projects" className="mt-4 inline-flex text-sm font-semibold text-sky-300 hover:text-sky-200">
                    Explore projects
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <SectionHeading
            eyebrow="Featured Blogs"
            title="Writing that explains your thinking"
          />
          <div className="grid gap-4">
            {starterBlogs.slice(0, 2).map((blog) => (
              <GlassCard key={blog._id} className="flex flex-col gap-4 md:flex-row">
                <img src={blog.image} alt={blog.title} className="h-44 w-full rounded-2xl object-cover md:w-44" />
                <div className="flex-1">
                  <p className="text-sm uppercase tracking-[0.24em] text-fuchsia-300">{blog.category}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{blog.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{blog.content}</p>
                  <Link to={`/blog/${blog.slug}`} className="mt-4 inline-flex text-sm font-semibold text-sky-300 hover:text-sky-200">
                    Read more
                  </Link>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage