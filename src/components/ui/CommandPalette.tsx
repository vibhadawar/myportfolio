import {
  ArrowRight,
  Check,
  Copy,
  FileText,
  FolderGit2,
  Mail,
  Search,
  Sparkles,
  Terminal,
} from 'lucide-react'
import { useCallback, useMemo, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PROFILE, PROJECTS } from '../../data/portfolio'
import { NativeModal } from './NativeModal'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
}

interface PaletteAction {
  id: string
  label: string
  category: 'Navigation' | 'Projects' | 'Actions'
  hint: string
  icon: 'nav' | 'project' | 'resume' | 'copy' | 'mail'
  run: () => void
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleClose = useCallback(() => {
    setQuery('')
    setCopied(false)
    onClose()
  }, [onClose])

  const scrollToSection = useCallback(
    (id: string) => {
      handleClose()
      if (location.pathname !== '/') {
        navigate('/')
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        }, 120)
        return
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    },
    [handleClose, location.pathname, navigate],
  )

  const actions: PaletteAction[] = useMemo(
    () => [
      {
        id: 'nav-about',
        label: 'Jump to About & Philosophy',
        category: 'Navigation',
        hint: '#about',
        icon: 'nav',
        run: () => scrollToSection('about'),
      },
      {
        id: 'nav-skills',
        label: 'Jump to Technical Skills',
        category: 'Navigation',
        hint: '#skills',
        icon: 'nav',
        run: () => scrollToSection('skills'),
      },
      {
        id: 'nav-projects',
        label: 'Jump to Selected Projects',
        category: 'Navigation',
        hint: '#projects',
        icon: 'nav',
        run: () => scrollToSection('projects'),
      },
      {
        id: 'nav-experience',
        label: 'Jump to Achievements & Leadership',
        category: 'Navigation',
        hint: '#experience',
        icon: 'nav',
        run: () => scrollToSection('experience'),
      },
      {
        id: 'nav-contact',
        label: 'Jump to Contact Form',
        category: 'Navigation',
        hint: '#contact',
        icon: 'mail',
        run: () => scrollToSection('contact'),
      },
      {
        id: 'action-resume',
        label: 'Open Interactive Resume / Print PDF',
        category: 'Actions',
        hint: '/resume',
        icon: 'resume',
        run: () => {
          handleClose()
          navigate('/resume')
        },
      },
      {
        id: 'action-copy-email',
        label: copied ? 'Email Copied to Clipboard' : `Copy Email (${PROFILE.email})`,
        category: 'Actions',
        hint: 'Clipboard',
        icon: 'copy',
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email)
            setCopied(true)
          } catch {
            // Fallback silently if clipboard permission is unavailable
          }
        },
      },
      ...PROJECTS.map((project) => ({
        id: `project-${project.slug}`,
        label: `${project.title} — ${project.category}`,
        category: 'Projects' as const,
        hint: project.impactMetric,
        icon: 'project' as const,
        run: () => {
          handleClose()
          navigate(`/projects/${project.slug}`)
        },
      })),
    ],
    [copied, handleClose, navigate, scrollToSection],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q),
    )
  }, [actions, query])

  const renderIcon = (icon: PaletteAction['icon']) => {
    switch (icon) {
      case 'project':
        return <FolderGit2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
      case 'resume':
        return <FileText className="h-4 w-4 text-violet-400" aria-hidden="true" />
      case 'copy':
        return copied ? (
          <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4 text-slate-400" aria-hidden="true" />
        )
      case 'mail':
        return <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
      default:
        return <Terminal className="h-4 w-4 text-violet-400" aria-hidden="true" />
    }
  }

  return (
    <NativeModal
      open={open}
      onClose={handleClose}
      titleId="command-palette-title"
      title="Quick Command Navigation"
      subtitle="Jump to sections, architectural case studies, or recruiter actions"
      maxWidthClass="w-full max-w-xl"
    >
      <div className="space-y-4">
        <search>
          <label htmlFor="command-search" className="visually-hidden">
            Search navigation commands and projects
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="command-search"
              type="search"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a section, project name, or action..."
              className="w-full rounded-xl border border-slate-700/70 bg-slate-950/80 py-2.5 pr-4 pl-10 text-sm text-slate-100 placeholder:text-slate-500 focus:border-violet-500/70 focus:outline-none"
            />
          </div>
        </search>

        <ul className="max-h-80 space-y-1.5 overflow-y-auto pr-1" aria-label="Command options">
          {filtered.length === 0 ? (
            <li className="flex items-center gap-2 rounded-xl border border-slate-800/70 bg-slate-900/40 px-4 py-6 text-sm text-slate-400">
              <Sparkles className="h-4 w-4 text-violet-400" aria-hidden="true" />
              No matching command found for &ldquo;{query}&rdquo;.
            </li>
          ) : (
            filtered.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={item.run}
                  className="group flex w-full items-center justify-between gap-3 rounded-xl border border-transparent px-3 py-2.5 text-left transition hover:border-violet-500/30 hover:bg-slate-900/80 focus-visible:border-violet-500/60 focus-visible:outline-none"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90">
                      {renderIcon(item.icon)}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-100 group-hover:text-white">
                        {item.label}
                      </p>
                      <p className="font-mono text-[11px] text-slate-500">{item.category}</p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden rounded-md border border-slate-800 bg-slate-950/70 px-2 py-0.5 font-mono text-[11px] text-slate-400 sm:inline-block">
                      {item.hint}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:text-violet-300"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </NativeModal>
  )
}
