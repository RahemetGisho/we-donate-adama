import { Loader2 } from 'lucide-react'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  loading = false,
  disabled = false,
  as: Tag = 'button',
  to,
  ...rest
}) {
  const cls = [
    'btn',
    `btn-${variant}`,
    size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : '',
    block ? 'btn-block' : ''
  ]
    .filter(Boolean)
    .join(' ')

  if (Tag === 'a' || to) {
    return (
      <a className={cls} href={to} {...rest}>
        {loading && <Loader2 className="anim-pulse" size={18} aria-hidden="true" />}
        {children}
      </a>
    )
  }

  return (
    <button className={cls} disabled={disabled || loading} {...rest}>
      {loading && <Loader2 className="anim-spin-slow" size={18} aria-hidden="true" />}
      {children}
    </button>
  )
}
