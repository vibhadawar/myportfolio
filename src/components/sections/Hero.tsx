import { motion } from 'framer-motion'
import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  FileText,
  Mail,
  Terminal,
} from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PROFILE } from '../../data/portfolio'
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons'
import { SpotlightCard } from '../ui/SpotlightCard'

type ConsoleTab = 'overview' | 'config'

const TELEMETRY_POINTS = [24, 38, 46, 52, 61, 69, 74, 80, 85, 89, 93, 97]

function buildSparklinePath(points: number[], width: number, height: number) {
  const stepX = width / (points.length - 1)
  return points
    .map((val, idx) => {
      const x = idx * stepX
      const y = height - (val / 100) * (height - 16) - 8
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(' ')
}

export function Hero() {
  const [activeTab, setActiveTab] = useState<ConsoleTab>('overview')
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedCode, setCopiedCode] = useState(false)

  const profileSnippet = `export const engineer: CandidateProfile = {
  name: "${PROFILE.name}",
  institute: "IIIT Lucknow · B.Tech IT (${PROFILE.studyPeriod})",
  focus: ["AI & Computer Vision", "FastAPI + React", "Web3"],
  competitive: { dsaSolved: "1,500+", leetcode: "Knight 1903" },
  fellowships: ["ATF Stage 2 (Top 8%)", "Logitech Zonalist"],
};`

  const copyText = async (text: string, target: 'email' | 'code') => {
    try {
      await navigator.clipboard.writeText(text)
      if (target === 'email') {
        setCopiedEmail(true)
        setTimeout(() => setCopiedEmail(false), 2000)
      } else {
        setCopiedCode(true)
        setTimeout(() => setCopiedCode(false), 2000)
      }
    } catch {
      // Clipboard blocked in restricted context
    }
  }

  const linePath = buildSparklinePath(TELEMETRY_POINTS, 340, 96)
  const areaPath = `${linePath} L 340 96 L 0 96 Z`

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Ambient architectural background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="bg-dot-subtle absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]" />
        <div className="absolute -top-40 left-1/4 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute top-12 right-0 h-[28rem] w-[28rem] rounded-full bg-blue-600/15 blur-[130px]" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left: Primary Narrative & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PROFILE.availability} · IIIT Lucknow</span>
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
  Passionate about{' '}
  <span className="bg-gradient-to-r from-violet-300 via-indigo-200 to-blue-400 bg-clip-text text-transparent">
    DSA, AI & Machine Learning
  </span>{' '}
  and building useful software.
         </h1>

  <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
  I&apos;m <strong className="font-semibold text-slate-200">{PROFILE.name}</strong>, a{' '}
  {PROFILE.degree} student at{' '}
  <strong className="font-medium text-slate-300">IIIT Lucknow</strong>.
  I enjoy solving problems, exploring AI/ML, and developing projects
  using Python, C++, React, and modern technologies.
</p>

<div className="mt-8 flex flex-wrap items-center gap-3.5">
  <a
    href="#projects"
    className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_-10px_rgba(99,102,241,0.65)] transition hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
  >
    View My Projects
  </a>


            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-violet-500/45 hover:bg-slate-800/80 hover:text-white"
            >
              <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Get in Touch</span>
            </a>

            <Link
              to="/resume"
              className="inline-flex items-center gap-2 rounded-xl border border-transparent px-3.5 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-800 hover:bg-slate-900/50 hover:text-white"
            >
              <FileText className="h-4 w-4 text-violet-400" aria-hidden="true" />
              <span>Interactive Resume</span>
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-6">
            <span className="font-mono text-xs text-slate-500">CONNECT //</span>
            <a
              href={PROFILE.socials[0].href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-slate-100"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.socials[1].href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-slate-100"
            >
              <LinkedInIcon className="h-4 w-4" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PROFILE.socials[2].href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition hover:text-slate-100"
            >
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>LeetCode</span>
            </a>
            <button
              type="button"
              onClick={() => copyText(PROFILE.email, 'email')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/60 px-2.5 py-1 font-mono text-xs text-slate-300 transition hover:border-violet-500/40 hover:text-white"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span className="text-emerald-300">Copied email</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span>{PROFILE.email}</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Right: Interactive Engineering Console Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <SpotlightCard className="p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
              <div className="flex items-center gap-2">
                <Terminal className="h-4 w-4 text-violet-400" aria-hidden="true" />
                <span className="font-mono text-xs font-medium text-slate-300">
                  engineer.telemetry
                </span>
              </div>

              <div
                role="tablist"
                aria-label="Engineering console views"
                className="inline-flex rounded-lg border border-slate-800 bg-slate-950/70 p-0.5"
              >
                {(
                  [
                    { id: 'overview', label: 'Overview' },
                    { id: 'config', label: 'profile.ts' },
                  ] as const
                ).map((tab) => {
                  const isActive = activeTab === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition ${
                        isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="hero-console-tab"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-md bg-gradient-to-r from-violet-600/40 to-blue-600/40 ring-1 ring-violet-400/40"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            {activeTab === 'overview' ? (
              <div className="mt-5 space-y-5">
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                    <p className="font-mono text-[11px] text-slate-500">DSA</p>
                    <p className="mt-1 font-display text-lg font-semibold text-slate-50">
                      1,500+
                    </p>
                    <p className="text-[11px] text-emerald-400">CF · CC · LC</p>
                  </div>
                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                    <p className="font-mono text-[11px] text-slate-500">LEETCODE</p>
                    <p className="mt-1 font-display text-lg font-semibold text-slate-50">
                      1,903
                    </p>
                    <p className="text-[11px] text-violet-300">Knight · 750+</p>
                  </div>
                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-3">
                    <p className="font-mono text-[11px] text-slate-500">AI / OCR</p>
                    <p className="mt-1 font-display text-lg font-semibold text-slate-50">
                      ~90%
                    </p>
                    <p className="text-[11px] text-blue-300">CV &amp; SymPy</p>
                  </div>
                </div>

                {/* Clean SVG Sparkline */}
                <div className="rounded-xl border border-slate-800/80 bg-slate-950/70 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-[11px] text-slate-400">
                      CONTEST &amp; PROBLEM TRAJECTORY
                    </span>
                    <span className="font-mono text-[11px] text-emerald-400">
                      Top 8% ATF &apos;26
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 340 96"
                    className="h-24 w-full overflow-visible"
                    role="img"
                    aria-label="Competitive programming and engineering growth chart showing steady upward progression"
                  >
                    <defs>
                      <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                      </linearGradient>
                      <linearGradient id="sparkStroke" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#a78bfa" />
                        <stop offset="100%" stopColor="#60a5fa" />
                      </linearGradient>
                    </defs>
                    <path d={areaPath} fill="url(#sparkFill)" />
                    <path
                      d={linePath}
                      fill="none"
                      stroke="url(#sparkStroke)"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="340" cy="10.4" r="4" fill="#60a5fa" />
                  </svg>
                </div>

                <div>
                  <p className="mb-2.5 font-mono text-[11px] text-slate-500">
                    PRIMARY ENGINEERING STACK
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['C++', 'Python', 'React.js', 'FastAPI', 'OpenCV', 'Docker'].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                        >
                          {tech}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-slate-400">
                    src/data/candidate.ts
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(profileSnippet, 'code')}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-violet-500/40 hover:text-white"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                        <span className="text-emerald-300">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre
                  tabIndex={0}
                  role="region"
                  aria-label="Candidate profile TypeScript definition"
                  className="overflow-x-auto rounded-xl border border-slate-800/80 bg-[#05070e] p-4 font-mono text-xs leading-relaxed text-slate-300"
                >
                  <code>{profileSnippet}</code>
                </pre>
              </div>
            )}
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  )
}
