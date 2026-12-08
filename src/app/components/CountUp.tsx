import { animate, useInView } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { cx } from '../lib/cx'

/** Counts from zero to `to` the first time it scrolls into view. */
export function CountUp({ to, className, duration = 1.3 }: { to: number; className?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(to)
      return
    }
    const controls = animate(0, to, { duration, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setValue(Math.round(v)) })
    return () => controls.stop()
  }, [inView, to, duration])

  return (
    <span ref={ref} className={cx('tabular-nums', className)}>
      {value}
    </span>
  )
}
