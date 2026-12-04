import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ProjectItem } from '../../types/portfolio'
import { GitHubIcon } from '../ui/BrandIcons'
import { NativeModal } from '../ui/NativeModal'

interface ProjectQuickModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectQuickModal({ project, onClose }: ProjectQuickModalProps) {
  return (
    <NativeModal
      open={Boolean(project)}
      onClose={onClose}
      titleId="project-modal-title"
      title={project ? project.title : 'Project Details'}
      subtitle={project ? `${project.role} · ${project.timeline}` : undefined}
      maxWidthClass="w-full max-w-3xl"
    >
      {project && (
        <div className="space-y-6">
          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {project.tagline}
          </p>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-3"
              >
                <p className="font-mono text-[11px] text-slate-500">{metric.label}</p>
                <p className="mt-1 font-display text-base font-semibold text-slate-100">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
              <h2 className="font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
                Problem Statement
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {project.problem}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4">
              <h2 className="font-mono text-xs font-semibold tracking-wider text-blue-300 uppercase">
                Engineered Solution
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {project.solution}
              </p>
            </div>
          </div>

          <div>
            <h2 className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
              <Layers className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
              <span>System Architecture Layers</span>
            </h2>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.architecture.map((node) => (
                <div
                  key={node.layer}
                  className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3.5"
                >
                  <p className="font-mono text-[11px] text-violet-300">{node.layer}</p>
                  <p className="mt-0.5 text-sm font-semibold text-slate-100">
                    {node.component}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {node.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-mono text-xs font-semibold tracking-wider text-slate-300 uppercase">
              Key Technical Outcomes
            </h2>
            <ul className="mt-2.5 space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-5">
            <div className="flex flex-wrap gap-2">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-slate-600 hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>Source Code</span>
              </a>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-blue-500/35 bg-blue-500/10 px-3.5 py-2 text-xs font-semibold text-blue-200 transition hover:border-blue-400/60 hover:bg-blue-500/20"
                >
                  <span>Live Preview</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <Link
              to={`/projects/${project.slug}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
            >
              <span>Full Architecture Case Study</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </NativeModal>
  )
}
