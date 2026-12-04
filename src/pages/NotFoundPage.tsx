import { ArrowLeft, Terminal } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center sm:px-6">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-500/30 bg-violet-500/10 text-violet-300">
        <Terminal className="h-5 w-5" aria-hidden="true" />
      </span>
      <p className="mt-5 font-mono text-xs tracking-widest text-violet-300 uppercase">
        HTTP 404 // Route Not Found
      </p>
      <h1 className="mt-3 text-3xl font-bold text-slate-50 sm:text-4xl">
        This endpoint doesn&apos;t exist.
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">
        The page or case study you requested has moved or isn&apos;t registered in the router.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </section>
  )
}
