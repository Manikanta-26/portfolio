import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { useEffect, useState } from 'react'

import { site } from '../../data/site'
import { Lines, Magnetic, Reveal } from './motion'
import { useLocalTime } from './Nav'

export function Footer() {
  const time = useLocalTime()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = window.setTimeout(() => setCopied(false), 1800)
    return () => window.clearTimeout(id)
  }, [copied])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
    } catch {
      // Clipboard blocked by the browser: the mailto link is still there.
    }
  }

  const rows = [
    ['Email', site.email, `mailto:${site.email}`],
    ['Phone', site.phone, `tel:${site.phone.replace(/\s/g, '')}`],
    ['GitHub', 'github.com/Manikanta-26', 'https://github.com/Manikanta-26'],
    ['LinkedIn', 'in/manikanta-appasi', 'https://www.linkedin.com/in/manikanta-appasi'],
  ]

  return (
    <footer id="contact" className="relative mt-32 overflow-hidden border-t border-line sm:mt-44">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(60%_100%_at_50%_0%,rgb(47_59_255/0.09),transparent)]" />
      <div className="relative mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
          <div>
            <Lines as="h2" className="font-display text-[clamp(48px,8vw,120px)]" lines={['Hiring for a', <>data <span className="text-accent">team</span></>]} />
            <Reveal delay={0.2} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Magnetic>
                <a href={`mailto:${site.email}`} className="inline-flex h-14 items-center gap-2 rounded-[16px] bg-fg px-7 text-[16px] font-medium text-bg transition-colors hover:bg-[#2b2925]">
                  {site.email}
                  <ArrowUpRight className="size-4" />
                </a>
              </Magnetic>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-11 items-center gap-2 rounded-[14px] border border-line-strong px-4 text-[13.5px] font-medium text-muted transition-colors hover:border-fg hover:text-fg"
              >
                {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
                {copied ? 'Copied' : 'Copy email'}
              </button>
              <p className="w-full text-[14px] text-muted sm:w-auto">
                {site.available ? site.availability : 'Not looking right now'}
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <dl className="divide-y divide-line border-y border-line text-[15px]">
              {rows.map(([label, value, href]) => (
                <div key={label} className="group flex items-baseline justify-between gap-6 py-4">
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
              Based in {site.location}, open to roles across {site.openTo}. It is {time} here; send a message and I will reply the same week.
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
