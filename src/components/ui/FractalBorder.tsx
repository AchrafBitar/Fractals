import { type HTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'

interface FractalBorderProps extends HTMLAttributes<HTMLDivElement> {
  intensity?: number
}

export function FractalBorder({
  intensity = 0.5,
  className,
  children,
  ...props
}: FractalBorderProps) {
  // Generate a crystalline clip-path based on intensity
  const points = generateFractalEdge(intensity)

  return (
    <div
      className={cn('relative', className)}
      style={{
        clipPath: `polygon(${points})`,
      }}
      {...props}
    >
      {children}
    </div>
  )
}

function generateFractalEdge(intensity: number): string {
  const segments = 20
  const maxOffset = intensity * 3

  const points: string[] = []

  // Top edge (left to right)
  for (let i = 0; i <= segments; i++) {
    const x = (i / segments) * 100
    const y = i === 0 || i === segments ? 0 : Math.random() * maxOffset
    points.push(`${x}% ${y}%`)
  }

  // Right edge (top to bottom)
  for (let i = 1; i < segments; i++) {
    const x = 100 - Math.random() * maxOffset
    const y = (i / segments) * 100
    points.push(`${x}% ${y}%`)
  }

  // Bottom edge (right to left)
  for (let i = segments; i >= 0; i--) {
    const x = (i / segments) * 100
    const y = i === 0 || i === segments ? 100 : 100 - Math.random() * maxOffset
    points.push(`${x}% ${y}%`)
  }

  // Left edge (bottom to top)
  for (let i = segments - 1; i > 0; i--) {
    const x = Math.random() * maxOffset
    const y = (i / segments) * 100
    points.push(`${x}% ${y}%`)
  }

  return points.join(', ')
}
