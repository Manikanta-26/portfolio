import { motion, useScroll, useSpring } from 'motion/react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { site } from '../../data/site'
import { cx } from '../lib/cx'

export function useLocalTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: site.timezone }).format(new Date()))
    tick()
    const id = window.setInterval(tick, 15_000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function Nav() {
  const time = useLocalTime()
  const location = useLocation()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > last && y > 120)
      setScrolled(y > 24)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const link = (to: string, label: string) => (
    <NavLink
      key={to}
      to={to}
      className={({ isActive }) => cx('link-draw text-[14px] transition-colors', isActive || (to !== '/' && location.pathname.startsWith(to)) ? 'text-fg' : 'text-muted hover:text-fg')}
    >
      {label}
    </NavLink>
  )

  return (
    <header className={cx('fixed inset-x-0 top-0 z-40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]', hidden && '-translate-y-full')}>
      <div className={cx('transition-colors duration-500', scrolled ? 'border-b border-line bg-bg/80 backdrop-blur-md' : 'border-b border-transparent')}>
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8">
          <Link to="/" className="group flex items-center gap-2 text-[15px] font-medium">
            <span aria-hidden className="round size-1.5 rounded-full bg-accent transition-transform duration-500 group-hover:scale-150" />
            {site.name}
          </Link>
          <nav className="flex items-center gap-6">
            {link('/#work', 'Projects')}
            {link('/about', 'About')}
            {/* Scrolls to the contact section: a mailto: link silently does
                nothing when the machine has no mail client registered. */}
            <Link to="/#contact" className="link-draw text-[14px] text-muted transition-colors hover:text-fg">
              Contact
            </Link>
            <span className="hidden text-[13px] tabular-nums text-faint sm:inline">
              {site.location} {time}
            </span>
          </nav>
        </div>
        <motion.div aria-hidden style={{ scaleX: progress }} className="h-px origin-left bg-accent/70" />
      </div>
    </header>
  )
}
