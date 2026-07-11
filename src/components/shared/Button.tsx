import type { Icon } from "@phosphor-icons/react";
import type { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant: "primary" | "secondary" | "ghost"
  icon?: Icon
}

const baseClasses = 
  'flex cursor-pointer items-center justify-center  text-md gap-2 px-4 py-4 transition-opacity disabled:opacity-80 disabled:cursor-not-allowed'

const variantClasses = {
  primary: 'bg-linear-to-b from-[#3270E2] to-brand text-text font-semibold rounded-md text-white border border-white/25 md:hover:brightness-125 active:bg-linear-to-t',
  secondary: '',
  ghost: ''
}

export function Button({
  variant,
  icon: Icon,
  children,
  className,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={[baseClasses, variantClasses[variant], className].join(' ')}
    >
      {Icon && <Icon size={18} weight="bold" />}
      {children}
    </button>
  )
}