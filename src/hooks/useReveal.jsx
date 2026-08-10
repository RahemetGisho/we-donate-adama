import { useEffect, useRef } from 'react'

export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const els = el.matches('.reveal') ? [el] : Array.from(el.querySelectorAll('.reveal'))
    if (els.length === 0) return
    if (typeof IntersectionObserver === 'undefined') {
      els.forEach((e) => e.classList.add('visible'))
      return
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            obs.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((e) => obs.observe(e))
    return () => obs.disconnect()
  }, [])

  return ref
}

export function Reveal({ children, delay = 0, className = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag className={`reveal ${className}`} style={{ '--reveal-delay': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  )
}
