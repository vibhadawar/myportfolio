import { AnimatePresence, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { SKILLS } from '../../data/portfolio'
import type { SkillCategory } from '../../types/portfolio'
import { SectionHeader } from '../ui/SectionHeader'
import { SpotlightCard } from '../ui/SpotlightCard'

const CATEGORIES: SkillCategory[] = [
  'All',
  'Languages',
  'AI & ML',
  'Frameworks & Web',
  'Tools & CS Core',
]

const TIER_STYLES = {
  Core: 'border-violet-500/30 bg-violet-500/10 text-violet-300',
  'AI / Systems': 'border-blue-500/30 bg-blue-500/10 text-blue-300',
  Production: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
} as const

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('All')

  const filteredSkills = useMemo(() => {
    if (selectedCategory === 'All') return SKILLS
    return SKILLS.filter((skill) => skill.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section id="skills" className="scroll-mt-24 border-t border-slate-900/90 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Technical Stack"
            title="Languages, AI frameworks & web tooling."
            description="Spans C++ algorithmic problem-solving, TensorFlow/OpenCV pipelines, and FastAPI + React full-stack delivery."
          />

          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-800/80 bg-[#0b0e18]/90 p-1.5"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative rounded-xl px-3.5 py-1.5 text-xs font-medium transition sm:text-sm ${
                    active ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600/35 to-blue-600/35 ring-1 ring-violet-400/40"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.22 }}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold text-slate-100">
                        {skill.name}
                      </h3>
                      <span
                        className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${
                          TIER_STYLES[skill.tier]
                        }`}
                      >
                        {skill.tier}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {skill.context}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-800/70 pt-3">
                    <span className="font-mono text-[11px] text-slate-500">
                      {skill.category}
                    </span>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
