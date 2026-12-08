// Public assets live under the configured base path, which is '/' locally but
// '/portfolio/' on GitHub Pages. A hard-coded '/images/...' would 404 there.
export const assetPath = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`
