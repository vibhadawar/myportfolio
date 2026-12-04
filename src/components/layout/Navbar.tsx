import { Command, FileText, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { PROFILE } from '../../data/portfolio'

interface NavbarProps {
  onOpenPalette: () => void
}

const NAV_LINKS = [
  { label: 'About', target: 'about' },
  { label: 'Skills', target: 'skills' },
  { label: 'Projects', target: 'projects' },
  { label: 'Achievements', target: 'experience' },
  { label: 'Contact', target: 'contact' },
]

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNavClick = (sectionId: string) => {
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
      }, 120)
      return
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="no-print sticky top-0 z-40 px-4 pt-3 sm:px-6">
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${
          scrolled
            ? 'glass-panel shadow-[0_12px_40px_-15px_rgba(0,0,0,0.8)]'
            : 'border border-transparent bg-transparent'
        }`}
      >
        <Link
          to="/"
          onClick={() => {
            setMobileOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-400"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-500/35 bg-gradient-to-br from-violet-500/20 to-blue-500/20 font-display text-sm font-bold text-white transition group-hover:border-violet-400/70">
            {PROFILE.initials}
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-tight text-slate-100 sm:inline">
            {PROFILE.name}
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.target}
              type="button"
              onClick={() => handleNavClick(link.target)}
              className="rounded-lg px-3 py-1.5 text-sm font-medium text-slate-400 transition hover:bg-slate-800/60 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick command palette"
            className="hidden items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-2.5 py-1.5 font-mono text-xs text-slate-400 transition hover:border-violet-500/40 hover:text-slate-200 sm:inline-flex"
          >
            <Command className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            <span>K</span>
          </button>

          <Link
            to="/resume"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-semibold text-violet-200 transition hover:border-violet-400/60 hover:bg-violet-500/20 sm:text-sm"
          >
            <FileText className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
            <span>Resume</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-slate-700 hover:text-white md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="glass-panel mx-auto mt-2 max-w-6xl rounded-2xl p-3 md:hidden"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => (
              <li key={link.target}>
                <button
                  type="button"
                  onClick={() => handleNavClick(link.target)}
                  className="flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-slate-300 transition hover:bg-slate-800/70 hover:text-white"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] text-slate-500">#{link.target}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
