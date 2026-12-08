import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router'

import { certifications, projects, services, site } from '../../data/site'
import { HeroChart } from '../components/HeroChart'
import { Lines, Parallax, Reveal } from '../components/motion'
import { WorkCard } from '../components/WorkCard'
import { assetPath } from '../lib/asset'
import { cx } from '../lib/cx'

const ease = [0.22, 1, 0.36, 1] as const

const facts = [
  { value: String(projects.length), label: 'projects, end to end' },
  { value: String(certifications.length), label: 'certifications' },
  { value: '2026', label: 'B.E. EEE graduate' },
]

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden">
        <HeroField />
        <HeroChart />

        <div className="relative mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-5 pt-24 sm:px-8">
          <p className="eyebrow">Python fullstack · GenAI · Data</p>
          <p className="hidden items-center gap-2 text-[13px] text-muted sm:flex">
            <span className="round size-1.5 animate-pulse rounded-full bg-accent" aria-hidden />
            {site.available ? `Open to roles across ${site.openTo}` : 'Not looking right now'}
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-10 pt-16 sm:px-8 sm:pb-14">
          <h1 className="font-display text-[clamp(64px,13.5vw,210px)]">
            {site.name.split(' ').map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.25 + i * 0.12, ease }}>
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-10 grid gap-8 border-t border-fg/15 pt-6 sm:grid-cols-[1.15fr_1fr] sm:items-start sm:gap-16"
          >
            <div className="max-w-md">
              <p className="text-pretty text-[17px] leading-relaxed text-muted sm:text-[19px]">{site.intro}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {site.roles.map((role) => (
                  <li key={role} className="chip">
                    {role}
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-3 gap-5 sm:justify-self-end sm:gap-10 sm:text-right">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <p className="font-display text-[32px] leading-none sm:text-[42px]">{fact.value}</p>
                  <p className="mt-1.5 text-[12.5px] leading-snug text-muted">{fact.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="overflow-hidden border-y border-line py-5" aria-hidden>
        <ul className="font-display flex w-max animate-marquee items-center gap-10 whitespace-nowrap text-[28px] text-fg/70 sm:text-[36px]">
          {[...site.marquee, ...site.marquee].map((item, i) => (
            <li key={i} className="flex items-center gap-10">
              {item}
              <span className="round size-2 rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      </div>

      {/* Projects */}
      <section id="work" className="mx-auto max-w-[1400px] scroll-mt-20 px-5 pt-24 sm:px-8 sm:pt-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="01">Selected work</SectionLabel>
            <Lines as="h2" className="font-display mt-4 text-[44px] sm:text-[64px]" lines={['Projects']} />
          </div>
          <Reveal className="max-w-[220px] text-[14px] leading-relaxed text-muted">
            {projects.length} projects, from an unclean dataset to a report someone else can read.
          </Reveal>
        </div>
        <div className="mt-12 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:gap-x-8 lg:gap-y-20">
          {projects.map((p, i) => (
            <WorkCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <SectionLabel index="02">About</SectionLabel>
        <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <Reveal>
            <Parallax src={assetPath('/images/workspace.jpg')} alt="A desk with a laptop showing a dashboard, and notes" className="aspect-[3/4] max-w-[460px] rounded-image" strength={6} />
          </Reveal>
          <div className="flex flex-col justify-center">
            <Lines
              as="h2"
              className="font-display text-balance text-[40px] sm:text-[56px] lg:text-[64px]"
              lines={['From circuits', 'to the numbers', 'they produce']}
            />
            <Reveal delay={0.2} className="mt-8 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">
              <p>
                I studied electrical engineering and kept ending up at the data. My final-year project was a simulation, and the parts I enjoyed were the measurements, the checks, and the numbers that did not match.
              </p>
              <p className="mt-4">
                So I took the Google, Power BI and Tableau certifications and pointed the same habit at business data. I am now adding Python fullstack and GenAI to that base, and looking for my first role in data, fullstack or electrical systems anywhere in India.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-8">
              <Link to="/about" className="group inline-flex items-center gap-1.5 text-[15px] font-medium">
                <span className="link-draw">More about me</span>
                <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
          <div>
            <SectionLabel index="03">Capabilities</SectionLabel>
            <Lines as="h2" className="font-display mt-4 text-[40px] sm:text-[56px]" lines={['What I do']} />
            <Reveal delay={0.1} className="mt-4 max-w-xs text-[15px] text-muted">
              Five things I do, in the order they usually happen.
            </Reveal>
          </div>
          <Services />
        </div>
      </section>

      {/* Certifications */}
      <section className="mx-auto max-w-[1400px] px-5 pt-32 sm:px-8 sm:pt-44">
        <SectionLabel index="04">Credentials</SectionLabel>
        <div className="mt-8">
          <Credentials />
        </div>
      </section>
    </>
  )
}

function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3">
      <span className="text-accent">{index}</span>
      <span aria-hidden className="h-px w-7 bg-line-strong" />
      <span>{children}</span>
    </p>
  )
}

// Slow colour fields behind the hero: the accent, a coral and a warm peach,
// blurred and drifting, fading into the paper before the intro line. The
// grain keeps it from reading as a flat gradient.
function HeroField() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 opacity-80 [mask-image:linear-gradient(to_bottom,#000_55%,transparent_96%)]">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6, ease }} className="absolute inset-0">
        <div className="round absolute -top-[25%] right-[-12%] h-[95%] w-[70%] animate-drift-a rounded-full bg-[radial-gradient(closest-side,rgb(47_59_255/0.62),transparent)] blur-3xl" />
        <div className="round absolute -top-[10%] left-[-12%] h-[80%] w-[62%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(255_106_61/0.55),transparent)] blur-3xl" />
        <div className="round absolute top-[22%] left-[32%] h-[70%] w-[56%] animate-drift-c rounded-full bg-[radial-gradient(closest-side,rgb(255_196_120/0.6),transparent)] blur-3xl" />
        <div className="round absolute top-[45%] right-[12%] h-[50%] w-[40%] animate-drift-b rounded-full bg-[radial-gradient(closest-side,rgb(196_170_255/0.45),transparent)] blur-3xl" />
      </motion.div>
      <div className="grain absolute inset-0" />
    </div>
  )
}

function Services() {
  const [open, setOpen] = useState(0)
  return (
    <ul className="border-t border-line">
      {services.map((s, i) => {
        const isOpen = open === i
        return (
          <li key={s.title} className="relative border-b border-line">
            <span
              aria-hidden
              className={cx('absolute left-0 top-1/2 h-9 w-px -translate-y-1/2 bg-accent transition-opacity duration-500', isOpen ? 'opacity-100' : 'opacity-0')}
            />
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="group flex w-full items-center gap-6 py-7 pl-4 text-left transition-[padding] duration-500 hover:pl-6"
            >
              <span className={cx('w-10 shrink-0 text-[14px] tabular-nums transition-colors', isOpen ? 'text-accent' : 'text-faint')}>0{i + 1}</span>
              <span className={cx('font-display flex-1 text-[32px] transition-colors sm:text-[44px]', isOpen ? 'text-fg' : 'text-fg/55 group-hover:text-fg')}>{s.title}</span>
              <span className={cx('grid size-10 shrink-0 place-items-center rounded-[12px] border border-line-strong transition-all duration-300', isOpen && 'rotate-90 border-fg bg-fg text-bg')}>
                <Plus className="size-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease }} className="overflow-hidden">
                  <p className="max-w-xl pb-8 pl-20 text-pretty text-[16px] leading-relaxed text-muted">{s.body}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        )
      })}
    </ul>
  )
}

function Credentials() {
  return (
    <div className="relative overflow-hidden rounded-[32px] bg-fg px-6 py-14 text-bg sm:px-14 sm:py-20">
      <div
        aria-hidden
        className="round pointer-events-none absolute -right-24 -top-24 size-[320px] rounded-full bg-[radial-gradient(closest-side,rgb(47_59_255/0.55),transparent)] blur-2xl"
      />
      <div className="relative mx-auto max-w-4xl">
        <div className="flex items-baseline justify-between gap-6">
          <p className="text-[14px] text-bg/60">Certifications</p>
          <p className="text-[14px] text-bg/40">2025 to 2026</p>
        </div>
        <ul className="mt-6 divide-y divide-bg/15 border-y border-bg/15">
          {certifications.map((c, i) => (
            <motion.li
              key={c.name}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.6, delay: i * 0.05, ease }}
              className="flex flex-col gap-1 py-5 transition-colors duration-300 hover:bg-bg/5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
            >
              <span className="font-display text-[26px] sm:text-[32px]">{c.name}</span>
              <span className="text-[14px] text-bg/60 sm:text-right">{c.issuer}</span>
            </motion.li>
          ))}
        </ul>
        <p className="mt-8 max-w-xl text-pretty text-[15px] leading-relaxed text-bg/60">
          Plus a B.E. in Electrical and Electronics Engineering from Vasavi College of Engineering, Osmania University (2026), with no backlogs.
        </p>
      </div>
    </div>
  )
}
