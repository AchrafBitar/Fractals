import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '@/lib/utils/cn'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label htmlFor={id} className="block text-sm text-muted-light">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            'w-full rounded-lg bg-surface border border-border px-4 py-2.5 text-white',
            'placeholder:text-muted/60 text-sm',
            'focus:outline-none focus:border-gold/40 focus:ring-1 focus:ring-gold/20',
            'transition-colors duration-200',
            error && 'border-accent-red focus:border-accent-red focus:ring-accent-red/20',
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-accent-red">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
