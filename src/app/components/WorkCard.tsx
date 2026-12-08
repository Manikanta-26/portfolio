import { motion, useMotionValue, useSpring } from 'motion/react'
import { useRef, useState } from 'react'
import { Link } from 'react-router'

import type { Project } from '../../data/site'
import { cx } from '../lib/cx'
import { Parallax } from './motion'

export function WorkCard({ project, index = 0 }: { project: Project; index?: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const [hover, setHover] = useState(false)
  const x = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })
  const y = useSpring(useMotionValue(0), { stiffness: 300, damping: 30 })

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={cx(project.size === 'large' ? 'md:col-span-2' : 'md:col-span-1')}
    >
      <Link
        ref={ref}
        to={`/work/${project.slug}`}
        className="group relative block"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        onMouseMove={(e) => {
          const rect = ref.current?.getBoundingClientRect()
          if (!rect) return
          x.set(e.clientX - rect.left)
          y.set(e.clientY - rect.top)
        }}
      >
        <div
          className={cx(
            'relative overflow-hidden rounded-image transition-[box-shadow,transform] duration-[700ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
            project.size === 'large' ? 'aspect-[16/10]' : 'aspect-[4/5] md:aspect-[4/4.6]',
            hover && 'shadow-[0_40px_80px_-50px_rgb(20_19_17/0.5)]',
          )}
          style={{ background: project.tint }}
        >
          <div className={cx('absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]', hover ? 'scale-[1.04]' : 'scale-100')}>
            <Parallax src={project.cover} alt={project.title} className="size-full" strength={6} />
          </div>

          {/* Index badge */}
          <span className="eyebrow absolute left-4 top-4 rounded-full bg-bg/75 px-3 py-1.5 text-fg/70 backdrop-blur-sm">
            {String(index + 1).padStart(2, '0')}
          </span>

          {/* Tools revealed on hover */}
          <div
            className={cx(
              'absolute inset-x-0 bottom-0 bg-gradient-to-t from-fg/75 via-fg/25 to-transparent p-5 pt-16 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
              hover ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0',
            )}
          >
            <ul className="flex flex-wrap gap-2">
              {project.deliverables.map((tool) => (
                <li key={tool} className="rounded-full bg-bg/90 px-3 py-1 text-[12px] font-medium text-fg">
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          <motion.span
            aria-hidden
            style={{ x, y }}
            className={cx(
              'pointer-events-none absolute left-0 top-0 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-[14px] bg-fg px-4 py-2.5 text-[13px] font-medium text-bg transition-[opacity,scale] duration-300 md:flex',
              hover ? 'scale-100 opacity-100' : 'scale-75 opacity-0',
            )}
          >
            View project
          </motion.span>
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[28px] sm:text-[32px]">
            <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              {project.title}
            </span>
          </h3>
          <p className="shrink-0 text-[13.5px] text-muted">
            {project.category}
            <span className="ml-3 tabular-nums text-faint">{project.year}</span>
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
