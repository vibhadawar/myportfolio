import { motion } from 'framer-motion'
import { Award, Briefcase, Calendar, MapPin } from 'lucide-react'
import { ACHIEVEMENTS, EXPERIENCES } from '../../data/portfolio'
import { SectionHeader } from '../ui/SectionHeader'
import { SpotlightCard } from '../ui/SpotlightCard'

const TYPE_BADGE = {
  Leadership: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  Campus: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  Community: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
} as const

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-t border-slate-900/90 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow="Achievements & Leadership"
          title="Competitive milestones, fellowships & campus leadership."
          description="National-level hackathon and fellowship selections, 1,500+ solved DSA problems, and student leadership across IIIT Lucknow."
        />

        {/* Achievements, Fellowships & Competitive Programming */}
        <div className="mt-12">
          <div className="mb-6 flex items-center gap-2.5">
            <Award className="h-4 w-4 text-violet-400" aria-hidden="true" />
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Competitive Programming, Fellowships &amp; Honors
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item) => (
              <SpotlightCard key={item.title} className="flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500">
                      {item.year}
                    </span>
                    <span className="rounded-md border border-blue-500/25 bg-blue-500/10 px-2 py-0.5 font-mono text-[11px] text-blue-300">
                      {item.metric}
                    </span>
                  </div>
                  <h4 className="mt-3 text-base font-semibold text-slate-100">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-violet-300">
                    {item.issuer}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-400">
                    {item.description}
                  </p>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>

        {/* Positions of Responsibility */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-2.5">
            <Briefcase className="h-4 w-4 text-blue-400" aria-hidden="true" />
            <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Positions of Responsibility
            </h3>
          </div>

          <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-gradient-to-b before:from-violet-500/60 before:via-blue-500/40 before:to-transparent sm:before:left-6">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="relative pl-11 sm:pl-16"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-2.5 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-violet-400 bg-[#06070d] shadow-[0_0_12px_rgba(139,92,246,0.8)] sm:left-[17px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
                </span>

                <SpotlightCard className="p-6">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h4 className="text-lg font-semibold text-slate-50 sm:text-xl">
                          {exp.role}
                        </h4>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                            TYPE_BADGE[exp.type]
                          }`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-violet-200">
                        <Briefcase className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                        <span>{exp.organization}</span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-400 sm:text-right">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-400">
                    {exp.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-slate-800/80 pt-4">
                    {exp.achievements.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {exp.stack.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 font-mono text-[11px] text-slate-400"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
