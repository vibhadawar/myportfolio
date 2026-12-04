import { X } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'

interface NativeModalProps {
  open: boolean
  onClose: () => void
  titleId: string
  title: string
  subtitle?: string
  children: ReactNode
  maxWidthClass?: string
}

/**
 * Accessible top-layer modal built on native <dialog>.
 * Relies on browser top-layer containment, Esc dismissal, and light-dismiss
 * (with pointer-bounds fallback for browsers without HTMLDialogElement.closedBy).
 */
export function NativeModal({
  open,
  onClose,
  titleId,
  title,
  subtitle,
  children,
  maxWidthClass = 'w-full max-w-3xl',
}: NativeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedOutsideRef = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }

    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [onClose])

  const isOutside = (clientX: number, clientY: number, dialog: HTMLDialogElement) => {
    const r = dialog.getBoundingClientRect()
    return clientX < r.left || clientX > r.right || clientY < r.top || clientY > r.bottom
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      closedby="any"
      onPointerDown={(e) => {
        const dialog = dialogRef.current
        if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
        pressedOutsideRef.current = isOutside(e.clientX, e.clientY, dialog)
      }}
      onPointerUp={(e) => {
        const dialog = dialogRef.current
        if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
        if (pressedOutsideRef.current && isOutside(e.clientX, e.clientY, dialog)) {
          dialog.close()
        }
        pressedOutsideRef.current = false
      }}
      className={`${maxWidthClass} overflow-hidden text-slate-200 backdrop:bg-[#04060d]/80`}
    >
      <div className="flex max-h-[calc(100dvh-2.5rem)] flex-col">
        <header className="flex items-start justify-between gap-4 border-b border-slate-800/80 bg-[#0d111f]/90 px-6 py-4">
          <div className="min-w-0">
            <h1 id={titleId} className="truncate text-lg font-semibold text-slate-50 sm:text-xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-0.5 truncate font-mono text-xs text-slate-400">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-700/70 bg-slate-900/70 text-slate-400 transition hover:border-violet-500/50 hover:text-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>
        <div className="overflow-y-auto p-6">{children}</div>
      </div>
    </dialog>
  )
}
