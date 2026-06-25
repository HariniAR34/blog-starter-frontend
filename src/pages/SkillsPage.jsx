import { GlassCard, SectionHeading, SkillBar } from '../components/UI.jsx'
import { skillProgress, skills } from '../data/portfolio.js'

const SkillGroup = ({ title, items }) => (
  <GlassCard>
    <h3 className="text-xl font-semibold text-white">{title}</h3>
    <div className="mt-4 flex flex-wrap gap-3">
      {items.map((item) => (
        <span key={item} className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-slate-200">
          {item}
        </span>
      ))}
    </div>
  </GlassCard>
)

const SkillsPage = () => (
  <div className="section-shell space-y-10">
    <SectionHeading
      eyebrow="Skills"
      title="Frontend, backend, database, and delivery"
    />

    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <SkillGroup title="Frontend Skills" items={skills.frontend} />
        <SkillGroup title="Backend Skills" items={skills.backend} />
      </div>
      <div className="space-y-6">
        <SkillGroup title="Database Skills" items={skills.database} />
        <SkillGroup title="Tools and Technologies" items={skills.tools} />
      </div>
    </div>

    <GlassCard>
      <h3 className="text-2xl font-semibold text-white">Progress Overview</h3>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {skillProgress.map((skill) => (
          <SkillBar key={skill.label} label={skill.label} value={skill.value} />
        ))}
      </div>
    </GlassCard>
  </div>
)

export default SkillsPage