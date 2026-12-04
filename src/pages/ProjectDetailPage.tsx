import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  GitBranch,
  Layers,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { ProjectPreviewGraphic } from '../components/projects/ProjectPreviewGraphic'
import { GitHubIcon } from '../components/ui/BrandIcons'
import { SpotlightCard } from '../components/ui/SpotlightCard'
import { PROJECTS } from '../data/portfolio'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug)
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null

  if (!project) {
    return <NotFoundPage />
  }

  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length]

  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        to="/#projects"
        className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-violet-500/40 hover:text-white"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to Selected Work</span>
      </Link>

      <motion.header
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="mt-8"
      >
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-300">
            {project.category}
          </span>
          <span className="font-mono text-xs text-slate-400">{project.timeline}</span>
          <span className="font-mono text-xs text-emerald-400">
            {project.impactMetric}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-50 sm:text-5xl">
          {project.title}
        </h1>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-slate-300">
          {project.tagline}
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:text-white sm:text-sm"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>View Source</span>
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 sm:text-sm"
            >
              <span>Live Deployment</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </motion.header>

      <div className="mt-10">
        <ProjectPreviewGraphic visualType={project.visualType} title={project.title} />
      </div>

      {/* Metrics Bar */}
      <section aria-label="Performance metrics" className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {project.metrics.map((metric) => (
          <SpotlightCard key={metric.label} className="p-4">
            <p className="font-mono text-[11px] text-slate-500">{metric.label}</p>
            <p className="mt-1.5 font-display text-2xl font-bold text-slate-50">
              {metric.value}
            </p>
          </SpotlightCard>
        ))}
      </section>

      {/* Problem & Solution */}
      <section className="mt-10 grid gap-5 md:grid-cols-2">
        <SpotlightCard className="p-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
            01 // The Engineering Challenge
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.problem}
          </p>
        </SpotlightCard>

        <SpotlightCard className="p-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
            02 // Architectural Approach
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.solution}
          </p>
        </SpotlightCard>
      </section>

      {/* Layered Architecture */}
      <section className="mt-10">
        <SpotlightCard className="p-6 sm:p-8">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-violet-400" aria-hidden="true" />
            <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
              03 // System Architecture Breakdown
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {project.architecture.map((node, i) => (
              <div
                key={node.layer}
                className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-violet-300">{node.layer}</span>
                  <span className="font-mono text-[11px] text-slate-600">0{i + 1}</span>
                </div>
                <h3 className="mt-1.5 text-base font-semibold text-slate-100">
                  {node.component}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {node.detail}
                </p>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </section>

      {/* Key Decisions & Outcomes */}
      <section className="mt-10 grid gap-5 lg:grid-cols-12">
        <SpotlightCard className="p-6 lg:col-span-7">
          <div className="flex items-center gap-2">
            <GitBranch className="h-4 w-4 text-blue-400" aria-hidden="true" />
            <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
              04 // Key Design Tradeoffs
            </h2>
          </div>

          <div className="mt-5 space-y-4">
            {project.decisions.map((decision) => (
              <div
                key={decision.title}
                className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4"
              >
                <h3 className="text-sm font-semibold text-slate-100 sm:text-base">
                  {decision.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {decision.rationale}
                </p>
              </div>
            ))}
          </div>
        </SpotlightCard>

        <SpotlightCard className="flex flex-col justify-between p-6 lg:col-span-5">
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-200 uppercase">
              05 // Measured Impact &amp; Stack
            </h2>
            <ul className="mt-4 space-y-3">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-slate-800/80 pt-5">
            <p className="mb-2.5 font-mono text-[11px] text-slate-500">TECH STACK</p>
            <ul className="flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </SpotlightCard>
      </section>

      {/* Next Case Study */}
      <div className="mt-12 border-t border-slate-800/80 pt-8">
        <Link
          to={`/projects/${nextProject.slug}`}
          className="group flex items-center justify-between rounded-2xl border border-slate-800/80 bg-[#0b0e18] p-5 transition hover:border-violet-500/40"
        >
          <div>
            <p className="font-mono text-xs text-slate-500">NEXT CASE STUDY</p>
            <p className="mt-1 text-lg font-semibold text-slate-100 group-hover:text-white">
              {nextProject.title} — {nextProject.category}
            </p>
          </div>
          <ArrowRight
            className="h-5 w-5 text-slate-400 transition group-hover:translate-x-1 group-hover:text-violet-300"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  )
}
