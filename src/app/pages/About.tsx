import { ArrowUpRight } from 'lucide-react'

import { certifications, experience, projects, site, toolkit } from '../../data/site'
import { CountUp } from '../components/CountUp'
import { Lines, Parallax, Reveal } from '../components/motion'
import { assetPath } from '../lib/asset'

export function About() {
  return (
    <article className="mx-auto max-w-[1400px] px-5 pt-28 sm:px-8 sm:pt-36">
      <p className="eyebrow flex items-center gap-3">
        <span className="text-accent">02</span>
        <span aria-hidden className="h-px w-7 bg-line-strong" />
        <span>About</span>
      </p>
      <Lines
        as="h1"
        className="font-display mt-4 text-balance text-[clamp(44px,7.5vw,112px)]"
        lines={['Python fullstack,', 'data analyst,', 'electrical engineer']}
      />
      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <Reveal>
          <Parallax src={assetPath('/images/workspace.jpg')} alt="A desk with a laptop showing a dashboard, and notes" className="aspect-[3/4] rounded-image" strength={6} />
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw group inline-flex items-center gap-1 text-muted hover:text-fg">
                  {s.label}
                  <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <div>
          <Reveal className="text-pretty text-[19px] leading-relaxed sm:text-[22px]">
            <p>
              I came to analysis through engineering: an electrical and electronics degree, a final-year project in motor drive simulation, and a growing preference for the part of the work where you check whether the numbers are right.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-col gap-5 text-[17px] leading-relaxed text-muted">
            <p>
              Since then I have worked through the Google Data Analytics, Power BI and Tableau certifications and built projects that go all the way from an unclean file to a report someone else can read: cleaning in Pandas, querying in SQL, presenting in Power BI and Excel. On top of that I am building Python fullstack and GenAI skills: FastAPI services and React interfaces, with LLM APIs and retrieval where they earn their place.
            </p>
            <p>
              I am at the start of my career and I am not pretending otherwise. What I have is a habit of testing my own output, a background that makes me useful around sensor and energy data, and enough SQL and Python to be handed a real dataset on day one. I am open to Python fullstack, data and electrical systems roles anywhere in India.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">Toolkit</h2>
            <div className="mt-4 grid gap-6 sm:grid-cols-3">
              {toolkit.map((group) => (
                <div key={group.group}>
                  <p className="eyebrow">{group.group}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="mt-16">
            <h2 className="text-[14px] text-muted">Education and certifications</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {experience.map((e) => (
                <li key={e.title} className="grid gap-1 py-5 transition-colors duration-300 hover:bg-surface/70 sm:grid-cols-[160px_1fr] sm:px-2">
                  <span className="text-[14px] tabular-nums text-faint">{e.period}</span>
                  <span>
                    <span className="block text-[16px] font-medium">{e.title}</span>
                    <span className="block text-[14.5px] text-muted">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.2} className="mt-16 grid grid-cols-3 gap-6">
            <div>
              <p className="font-display text-[52px] leading-none sm:text-[72px]">
                <CountUp to={projects.length} />
              </p>
              <p className="mt-2 text-[14px] text-muted">projects</p>
            </div>
            <div>
              <p className="font-display text-[52px] leading-none sm:text-[72px]">
                <CountUp to={certifications.length} />
              </p>
              <p className="mt-2 text-[14px] text-muted">certifications</p>
            </div>
            <div>
              <p className="font-display text-[52px] leading-none sm:text-[72px]">2026</p>
              <p className="mt-2 text-[14px] text-muted">graduated</p>
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  )
}
