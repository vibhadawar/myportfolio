import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, Eye } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PROJECTS } from '../../data/portfolio'
import type { ProjectCategory, ProjectItem } from '../../types/portfolio'
import { ProjectPreviewGraphic } from '../projects/ProjectPreviewGraphic'
import { ProjectQuickModal } from '../projects/ProjectQuickModal'
import { GitHubIcon } from '../ui/BrandIcons'
import { SectionHeader } from '../ui/SectionHeader'
import { SpotlightCard } from '../ui/SpotlightCard'

const PROJECT_CATEGORIES: ProjectCategory[] = ['All', 'AI & Vision', 'Web3']

export function ProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All')
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.category === selectedCategory)
  }, [selectedCategory])

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-slate-900/90 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="Selected Projects"
            title="AI platforms, symbolic solvers & Web3 systems."
            description="End-to-end applications built with FastAPI, OpenCV, EasyOCR, SymPy, React, and Solidity. Inspect quick specs or open any full architecture case study."
          />

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-800/80 bg-[#0b0e18]/90 p-1.5"
          >
            {PROJECT_CATEGORIES.map((category) => {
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
                      layoutId="projects-filter-pill"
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

        <motion.div layout className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const isFlagshipWide =
                selectedCategory === 'All' && filteredProjects.length === 3 && index === 0

              return (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  className={isFlagshipWide ? 'lg:col-span-2' : ''}
                >
                  <SpotlightCard
                    as="article"
                    className={`group flex h-full flex-col justify-between p-5 sm:p-6 ${
                      isFlagshipWide ? 'lg:grid lg:grid-cols-12 lg:items-center lg:gap-7' : ''
                    }`}
                  >
                    <div className={isFlagshipWide ? 'lg:col-span-6' : ''}>
                      <ProjectPreviewGraphic
                        visualType={project.visualType}
                        title={project.title}
                      />
                    </div>

                    <div
                      className={`flex h-full flex-col justify-between ${
                        isFlagshipWide ? 'mt-5 lg:col-span-6 lg:mt-0' : 'mt-5'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-violet-300">
                            {project.category}
                          </span>
                          <span className="font-mono text-xs text-emerald-400">
                            {project.impactMetric}
                          </span>
                        </div>

                        <h3 className="mt-3 text-xl font-semibold text-slate-50 sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-slate-300">
                          {project.tagline}
                        </p>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                          {project.summary}
                        </p>

                        <ul className="mt-4 flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <li
                              key={tech}
                              className="rounded-md border border-slate-800 bg-slate-950/80 px-2 py-0.5 font-mono text-[11px] text-slate-300"
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setActiveProject(project)}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-violet-500/50 hover:text-white"
                          >
                            <Eye className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                            <span>Quick Spec</span>
                          </button>

                          <Link
                            to={`/projects/${project.slug}`}
                            className="inline-flex items-center gap-1 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-200 transition hover:border-violet-400/60 hover:bg-violet-500/20"
                          >
                            <span>Case Study</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} source code on GitHub`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/70 text-slate-400 transition hover:border-slate-700 hover:text-white"
                          >
                            <GitHubIcon className="h-4 w-4" />
                          </a>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${project.title} live deployment`}
                              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-950/70 text-slate-400 transition hover:border-blue-500/40 hover:text-blue-300"
                            >
                              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectQuickModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  )
}
