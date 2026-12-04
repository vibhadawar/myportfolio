import type { MouseEvent, ReactNode } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'article' | 'section'
}

/**
 * Glassmorphic bento container with a 1px gradient hairline border
 * and a cursor-reactive spotlight driven purely by CSS variables.
 */
export function SpotlightCard({
  children,
  className = '',
  as: Component = 'div',
}: SpotlightCardProps) {
  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    event.currentTarget.style.setProperty('--mouse-x', `${x}px`)
    event.currentTarget.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <Component
      onMouseMove={handleMouseMove}
      className={`gradient-border-card spotlight-surface rounded-2xl ${className}`}
    >
      {children}
    </Component>
  )
}
