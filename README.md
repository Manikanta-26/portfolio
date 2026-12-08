# Portfolio

A portfolio for a data analyst: a counted preloader, an oversized name, a
tools marquee, a project grid with parallax and a cursor-following label, an
about teaser, an expanding capabilities list, a certifications block and a
contact footer with email, phone and profile links. Each project has a
case-study page with a next-project link, and there is a full about page.

## Run it

```sh
bun install
bun run dev        # http://localhost:5173, hot reload (SPA only, no Worker)
bun run build      # dist/client (assets) + dist/portfolio/index.js (Worker)
```

`vite dev` runs the frontend without the Cloudflare plugin: the plugin needs
workerd, and Miniflare reaches it through an undici dispatcher that Bun's
`fetch()` ignores ([oven-sh/bun#39247](https://github.com/oven-sh/bun/issues/39247)),
so under Bun it cannot start. The Worker (`/api/*`) is therefore built and
served only by `bun run build` and a deploy; the site itself does not call it.

## Make it yours

- `src/data/site.ts` is the whole site: your name, role, location, socials,
  projects, services, testimonials and experience. Images live in
  `public/images`; each project has one cover and the case-study page crops it
  for detail shots until you add more.
- `src/app/pages/*` are the three pages; `src/app/components/motion.tsx` holds
  the reusable animation pieces (masked line reveals, parallax, magnetic
  buttons, the rotating badge).
- `src/styles.css` holds the tokens: a paper canvas, ink text, one electric
  accent, Bricolage Grotesque for display type. Everything rounded is a
  squircle via `corner-shape`; true circles use `.round`.
- `src/worker/index.ts` still serves `/api/contact`, which validates and
  acknowledges a message. The footer links to email and phone instead; wire the
  route to an email API (key in Sites → Secrets) if you want the form back.

Motion respects `prefers-reduced-motion`, and the preloader runs once per tab.

## Deploy with Freebuff Sites

`deploy.json` points at the build output. After `bun run build`, deploy with
the `sites_deploy` tool from this directory.
