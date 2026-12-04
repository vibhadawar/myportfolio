import { ArrowUpRight, Command } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PROFILE } from '../../data/portfolio'

const CURRENT_YEAR = new Date().getFullYear()

interface FooterProps {
  onOpenPalette: () => void
}

export function Footer({ onOpenPalette }: FooterProps) {
  return (
    <footer className="no-print border-t border-slate-800/70 bg-[#05060b]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-md border border-violet-500/35 bg-violet-500/10 font-display text-xs font-bold text-violet-200">
              {PROFILE.initials}
            </span>
            <span className="font-display text-sm font-semibold text-slate-200">
              {PROFILE.name}
            </span>
            <span className="hidden text-slate-700 sm:inline">•</span>
            <span className="hidden font-mono text-xs text-slate-500 sm:inline">
              {PROFILE.degree}
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Designed &amp; engineered with React, TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-violet-500/40 hover:text-white"
          >
            <Command className="h-3 w-3 text-violet-400" aria-hidden="true" />
            <span>K Quick Jump</span>
          </button>

          <Link to="/resume" className="transition hover:text-slate-100">
            Resume
          </Link>

          {PROFILE.socials.slice(0, 3).map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-0.5 transition hover:text-slate-100"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
            </a>
          ))}

          <span className="font-mono text-[11px] text-slate-600">
            &copy; {CURRENT_YEAR} {PROFILE.name}
          </span>
        </div>
      </div>
    </footer>
  )
}
