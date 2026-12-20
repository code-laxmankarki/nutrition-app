import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonBaseProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'accent'
  fullWidth?: boolean
}

interface ButtonProps
  extends ButtonBaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {}

interface LinkButtonProps
  extends ButtonBaseProps,
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {}

function buttonClassName(variant: ButtonBaseProps['variant'], fullWidth?: boolean) {
  return `button button--${variant ?? 'primary'}${fullWidth ? ' button--full' : ''}`
}

export function Button({ children, variant, fullWidth, ...props }: ButtonProps) {
  return (
    <button className={buttonClassName(variant, fullWidth)} {...props}>
      {children}
    </button>
  )
}

export function LinkButton({ children, variant, fullWidth, ...props }: LinkButtonProps) {
  return (
    <a className={buttonClassName(variant, fullWidth)} {...props}>
      {children}
    </a>
  )
}
