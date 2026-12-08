import { ArrowUpRight } from 'lucide-react'

import { site } from '../../data/site'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

export function Footer() {
  const time = useLocalTime()

  const rows = [
    ['Email', site.email, `mailto:${site.email}`],
    ['Phone', site.phone, `tel:${site.phone.replace(/\s/g, '')}`],
    ['GitHub', 'github.com/Manikanta-26', 'https://github.com/Manikanta-26'],
    ['LinkedIn', 'in/manikanta-appasi', 'https://www.linkedin.com/in/manikanta-appasi'],
  ]

  return (
    <footer id="contact" className="mt-32 border-t border-line sm:mt-44">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <Lines as="h2" className="font-display text-[clamp(48px,8vw,120px)]" lines={['Hiring for a', <>data <span className="text-accent">team</span></>]} />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Magnetic>
                <a href={`mailto:${site.email}`} className="inline-flex h-14 items-center gap-2 rounded-[16px] bg-fg px-7 text-[16px] font-medium text-bg transition-colors hover:bg-[#2b2925]">
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <p className="text-[14px] text-muted">
                {site.available ? 'Open to entry-level data analyst roles, Hyderabad or Bangalore' : 'Not looking right now'}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <dl className="divide-y divide-line border-y border-line text-[15px]">
              {rows.map(([label, value, href]) => (
                <div key={label} className="flex items-baseline justify-between gap-6 py-4">
                  <dt className="text-muted">{label}</dt>
                  <dd>
                    <a href={href} className="link-draw">
                      {value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-[13.5px] text-muted">
              Based in {site.location}, {time}. Send a message and I will reply the same week.
            </p>
          </Reveal>
        </div>

        <div className="mt-24 grid gap-8 border-t border-line pt-8 text-[14px] sm:grid-cols-3">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="link-draw text-muted transition-colors hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-faint sm:text-center">
            {site.location}, {time}
          </p>
          <p className="text-faint sm:text-right">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  )
}
