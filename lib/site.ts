/**
 * Where Atlas is hosted: GitHub Pages, project site under /design.
 * Used by next.config.ts (basePath) and by the registry build (absolute
 * URLs for registryDependencies between Atlas items).
 */
export const BASE_PATH = "/design"
export const SITE_URL = `https://abdulwahed-sweden.github.io${BASE_PATH}`

/**
 * Base URL written into registry items. Override with ATLAS_REGISTRY_URL
 * (e.g. http://localhost:3000/design) to test a local static build; the
 * committed public/r must always use SITE_URL.
 */
export const REGISTRY_URL = (
  process.env.ATLAS_REGISTRY_URL ?? SITE_URL
).replace(/\/$/, "")
