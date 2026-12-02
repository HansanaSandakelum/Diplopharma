import { ArrowRight } from 'lucide-react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router'
import { buttonClasses, type Size, type Variant } from './buttonClasses'

interface CommonProps {
  variant?: Variant
  size?: Size
  /** Show the small arrow that nudges right on hover */
  arrow?: boolean
  className?: string
  children: ReactNode
}

type LinkButtonProps = CommonProps & { to: string; href?: never } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'href' | 'className' | 'children'
  >
type AnchorButtonProps = CommonProps & { href: string; to?: never } & Omit<
    AnchorHTMLAttributes<HTMLAnchorElement>,
    'href' | 'className' | 'children'
  >
type NativeButtonProps = CommonProps & { to?: never; href?: never } & Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'className' | 'children'
  >

export type ButtonProps = LinkButtonProps | AnchorButtonProps | NativeButtonProps

function Content({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.75}
          className="size-4 transition-transform duration-300 ease-out-quint group-hover/btn:translate-x-1"
        />
      )}
    </>
  )
}

export function Button(props: ButtonProps) {
  if ('to' in props && props.to !== undefined) {
    const { to, variant, size, arrow, className, children, ...rest } = props
    const classes = buttonClasses(variant, size, className)
    // In-page anchors are plain links so Lenis can smooth-scroll to them.
    if (to.startsWith('#')) {
      return (
        <a href={to} className={classes} {...rest}>
          <Content arrow={arrow}>{children}</Content>
        </a>
      )
    }
    return (
      <Link to={to} className={classes} {...rest}>
        <Content arrow={arrow}>{children}</Content>
      </Link>
    )
  }
  if ('href' in props && props.href !== undefined) {
    const { href, variant, size, arrow, className, children, ...rest } = props
    return (
      <a href={href} className={buttonClasses(variant, size, className)} {...rest}>
        <Content arrow={arrow}>{children}</Content>
      </a>
    )
  }
  const {
    variant,
    size,
    arrow,
    className,
    children,
    type = 'button',
    ...rest
  } = props as NativeButtonProps
  return (
    <button type={type} className={buttonClasses(variant, size, className)} {...rest}>
      <Content arrow={arrow}>{children}</Content>
    </button>
  )
}
