import type { InputHTMLAttributes, ReactNode } from "react"

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix' | 'suffix'> {
  prefix?: ReactNode
  suffix?: ReactNode
  wrapperClassName?: string
}

export function Input({
  prefix,
  suffix,
  className,
  wrapperClassName,
  ...props
}: InputProps) {
  return (
    <div
      className={`flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-foreground focus-within:border-brand focus-within:ring-1 focus-within:ring-brand transition-colors ${wrapperClassName || ""}`}
    >
      {prefix && (
        <span className="flex items-center text-foreground-secondary">
          {prefix}
        </span>
      )}
      <input
        className={`flex-1 bg-transparent outline-none placeholder:text-foreground-muted disabled:cursor-not-allowed disabled:opacity-50 ${className || ""}`}
        {...props}
      />
      {suffix && (
        <span className="flex items-center text-foreground-secondary">
          {suffix}
        </span>
      )}
    </div>
  )
}
