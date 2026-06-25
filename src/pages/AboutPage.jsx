import { GlassCard, SectionHeading } from '../components/UI.jsx'
import { educationTimeline, profile } from '../data/portfolio.js'

const AboutPage = () => (
  <div className="section-shell space-y-10">
    <SectionHeading
      eyebrow="About Me"
      title="A fresher developer with product-minded habits"
    />

    <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
      <GlassCard>
        <h3 className="text-2xl font-semibold text-white">Personal Summary</h3>
        <p className="mt-4 leading-8 text-slate-300">
          {profile.name} is a fresher full stack developer focused on building modern MERN applications, intuitive dashboards, and clean UI experiences that help recruiters quickly understand skill depth.
        </p>
        <p className="mt-4 leading-8 text-slate-300">
          The portfolio is intentionally structured to demonstrate public-facing pages, blog publishing, admin workflows, and secure authentication in one polished project.
        </p>
        <h4 className="mt-8 text-lg font-semibold text-white">Career Objective</h4>
        <p className="mt-3 leading-8 text-slate-300">
          To join a growth-oriented team as a fresher full stack developer, contribute reliable React and Node.js features, and keep improving through feedback, code reviews, and shipping production-ready work.
        </p>
      </GlassCard>

      <GlassCard>
        <h3 className="text-2xl font-semibold text-white">Education Timeline</h3>
        <div className="mt-6 space-y-5">
          {educationTimeline.map((item) => (
            <div key={item.year} className="border-l border-sky-400/30 pl-4">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-sky-300">{item.year}</p>
              <p className="mt-2 text-lg font-semibold text-white">{item.title}</p>
              <p className="mt-2 text-sm leading-7 text-slate-300">{item.description}</p>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  </div>
)

export default AboutPage