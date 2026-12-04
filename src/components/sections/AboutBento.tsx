import { motion } from 'framer-motion'
import {
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  MapPin,
  Trophy,
} from 'lucide-react'
import { PROFILE } from '../../data/portfolio'
import { SectionHeader } from '../ui/SectionHeader'
import { SpotlightCard } from '../ui/SpotlightCard'

const PRINCIPLES = [
 {
  title: 'Problem Solving & DSA',
  detail: 'Practicing Data Structures and Algorithms while improving problem-solving skills through competitive programming.',
},
{
  title: 'AI/ML & Innovation',
  detail: 'Exploring machine learning, computer vision, and AI to build practical projects.',
},
{
  title: 'Software Development',
  detail: 'Building projects using Python, C++, React, FastAPI, and modern web technologies.',
},
]

export function AboutBento() {
  return (
    <section id="about" className="scroll-mt-24 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
  eyebrow="About Me"
  title="Solving Problems. Exploring AI. Building the Future."
  description="I'm an undergraduate at IIIT Lucknow interested in problem-solving, Data Structures & Algorithms, AI/ML, and building projects with modern technologies."
/>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12"
        >
          {/* Card 1: Narrative & Coursework */}
          <SpotlightCard className="p-6 md:col-span-6 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-300">
                <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{PROFILE.university}</span>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {PROFILE.studyPeriod} · CGPA {PROFILE.cgpa}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-semibold text-slate-50 sm:text-2xl">
              {PROFILE.aboutLead}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              {PROFILE.aboutBody}
            </p>

            <div className="mt-6 border-t border-slate-800/80 pt-5">
              <p className="mb-3 font-mono text-[11px] tracking-wider text-slate-500 uppercase">
                Relevant B.Tech IT Coursework
              </p>
              <ul className="flex flex-wrap gap-2">
                {PROFILE.coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 py-1 text-xs text-slate-300"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>

          {/* Card 2: DSA & Competitive Programming */}
          <SpotlightCard className="p-6 md:col-span-6 lg:col-span-5">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-300">
                <Trophy className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span className="font-mono uppercase tracking-wider">Competitive Coding</span>
              </div>
              <span className="rounded-full border border-blue-500/25 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[11px] text-blue-300">
                {PROFILE.dsaStats.leetcodeRating}
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-display text-4xl font-bold text-slate-50">
                {PROFILE.dsaStats.totalSolved.toLocaleString()}+
              </span>
              <span className="text-sm text-slate-400">
                problems solved · {PROFILE.dsaStats.codechefRating}
              </span>
            </div>

            <div className="mt-6 space-y-3.5">
              {PROFILE.dsaStats.platforms.map((platform) => (
                <div key={platform.name} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate text-slate-300">{platform.name}</span>
                    <span className="shrink-0 font-mono text-slate-400">
                      {platform.stat}
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
                      style={{ width: `${platform.fillPct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Card 3: Engineering Principles */}
          <SpotlightCard className="p-6 md:col-span-3 lg:col-span-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-violet-300">
              <Layers className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span className="font-mono uppercase tracking-wider">Engineering Focus</span>
            </div>

            <ul className="mt-5 space-y-4">
              {PRINCIPLES.map((item) => (
                <li key={item.title} className="border-l-2 border-violet-500/35 pl-3.5">
                  <p className="text-sm font-semibold text-slate-100">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          {/* Card 4: Currently Building & Exploring */}
          <SpotlightCard className="p-6 md:col-span-3 lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-blue-300">
              <Cpu className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span className="font-mono uppercase tracking-wider">Focus Domains</span>
            </div>

            <ul className="mt-5 space-y-3">
              {PROFILE.currentlyExploring.map((item) => (
                <li
                  key={item.topic}
                  className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5 transition hover:border-blue-500/30"
                >
                  <p className="text-sm font-semibold text-slate-100">{item.topic}</p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </SpotlightCard>

          {/* Card 5: Location & Availability */}
          <SpotlightCard className="flex flex-col justify-between p-6 md:col-span-6 lg:col-span-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-emerald-300">
                <Compass className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                <span className="font-mono uppercase tracking-wider">Availability</span>
              </div>

              <h3 className="mt-4 text-lg font-semibold text-slate-50">
                SWE & AI Internships
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                Open to Software Engineering, ML/AI Engineering, and Full-Stack internship
                opportunities.
              </p>
            </div>

            <div className="mt-6 space-y-2 border-t border-slate-800/80 pt-4 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                <span>IIIT Lucknow · {PROFILE.location}</span>
              </div>
              <p className="font-mono text-[11px] text-slate-500">{PROFILE.timezone}</p>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  )
}
