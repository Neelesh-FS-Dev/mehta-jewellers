import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes, type SelectHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

const baseField =
  'w-full rounded-lg border border-charcoal-200 bg-white px-4 py-2.5 text-sm text-ink ' +
  'placeholder:text-charcoal-300 transition-colors ' +
  'focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/20 ' +
  'disabled:cursor-not-allowed disabled:bg-charcoal-50'

interface FieldWrapProps {
  label?: string
  error?: string
  required?: boolean
  htmlFor?: string
  children: React.ReactNode
  className?: string
}

export function Field({
  label,
  error,
  required,
  htmlFor,
  children,
  className,
}: FieldWrapProps) {
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="block text-xs font-medium uppercase tracking-wider text-charcoal-500"
        >
          {label}
          {required && <span className="ml-0.5 text-rose">*</span>}
        </label>
      )}
      {children}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}

export const Input = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn(baseField, className)} {...props} />
))
Input.displayName = 'Input'

export const Textarea = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(baseField, 'min-h-28 resize-y', className)}
    {...props}
  />
))
Textarea.displayName = 'Textarea'

export const Select = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement>
>(({ className, children, ...props }, ref) => (
  <select ref={ref} className={cn(baseField, 'pr-8', className)} {...props}>
    {children}
  </select>
))
Select.displayName = 'Select'
