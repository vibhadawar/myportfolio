
import { ArrowLeft, Download } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ACHIEVEMENTS, EXPERIENCES, PROFILE, PROJECTS } from '../data/portfolio'

export function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-violet-500/40 hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Download Resume PDF */}
        <a
          href="/Vibha_Dawar final.pdf"
          download="Vibha_Dawar final.pdf"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110 sm:text-sm"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download Resume PDF</span>
        </a>
      </div>

      <article className="print-sheet glass-panel rounded-2xl p-6 sm:p-10">

        {/* Header */}
        <header className="border-b border-slate-800 pb-6">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-50">
                {PROFILE.name}
              </h1>
              <p className="mt-1 text-sm font-medium text-violet-300">
                {PROFILE.title} · {PROFILE.degree}
              </p>
            </div>

            <div className="space-y-0.5 font-mono text-xs text-slate-400 sm:text-right">
              <p>{PROFILE.email}</p>
              <p>{PROFILE.phone}</p>
              <p>IIIT Lucknow · {PROFILE.availability}</p>
            </div>
          </div>
        </header>

        {/* Education */}
        <section className="mt-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
            Education
          </h2>

          <div className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-slate-100">
                {PROFILE.university}
              </p>
              <p className="text-xs text-slate-400">
                {PROFILE.degree} · Relevant Coursework:{' '}
                {PROFILE.coursework.join(', ')}
              </p>
            </div>

            <div className="font-mono text-xs text-slate-300">
              {PROFILE.studyPeriod} · CGPA {PROFILE.cgpa}
            </div>
          </div>
        </section>

        {/* Skill Summary */}
        <section className="mt-7 border-t border-slate-800/80 pt-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
            Skill Summary
          </h2>

          <div className="mt-2.5 space-y-1.5 text-xs text-slate-300">
            <p>
              <strong className="text-slate-100">Languages:</strong>{' '}
              C++, Python, JavaScript, SQL
            </p>

            <p>
              <strong className="text-slate-100">
                Frameworks &amp; Libraries:
              </strong>{' '}
              Large Language Models, TensorFlow, Keras, Scikit-learn,
              OpenCV, NumPy, Pandas, Matplotlib, FastAPI, React.js
            </p>

            <p>
              <strong className="text-slate-100">
                AI &amp; Machine Learning:
              </strong>{' '}
              Deep Learning, Reinforcement Learning, Natural Language
              Processing, Computer Vision
            </p>

            <p>
              <strong className="text-slate-100">
                Tools &amp; Platforms:
              </strong>{' '}
              Git, GitHub, Docker, Jupyter Notebook, VS Code, MySQL,
              Linux, Windows, Vercel, Firebase
            </p>

            <p>
              <strong className="text-slate-100">CS Fundamentals:</strong>{' '}
              Data Structures &amp; Algorithms, OOP, DBMS,
              Operating Systems, Computer Networks
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="mt-7 border-t border-slate-800/80 pt-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
            Projects
          </h2>

          <div className="mt-3 space-y-4">
            {PROJECTS.map((project) => (
              <div key={project.slug}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-100">
                    {project.title}{' '}
                    <span className="font-mono text-xs font-normal text-slate-400">
                      ({project.stack.join(', ')})
                    </span>
                  </p>

                  <span className="font-mono text-xs text-emerald-400">
                    {project.impactMetric}
                  </span>
                </div>

                <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-300">
                  {project.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="mt-7 border-t border-slate-800/80 pt-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
            Achievements
          </h2>

          <ul className="mt-2.5 list-disc space-y-1.5 pl-4 text-xs leading-relaxed text-slate-300">
            {ACHIEVEMENTS.map((ach) => (
              <li key={ach.title}>
                <strong className="text-slate-100">
                  {ach.title}
                </strong>{' '}
                ({ach.metric}) — {ach.description}
              </li>
            ))}
          </ul>
        </section>

        {/* Positions of Responsibility */}
        <section className="mt-7 border-t border-slate-800/80 pt-6">
          <h2 className="font-mono text-xs font-semibold tracking-wider text-violet-300 uppercase">
            Positions of Responsibility
          </h2>

          <div className="mt-3 space-y-4">
            {EXPERIENCES.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-100">
                    {exp.role}{' '}
                    <span className="font-normal text-slate-400">
                      — {exp.organization}
                    </span>
                  </p>

                  <span className="font-mono text-xs text-slate-400">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {exp.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

      </article>
    </div>
  )
}
