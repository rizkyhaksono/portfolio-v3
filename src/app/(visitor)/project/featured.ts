const HOME_COUNT = 6

type Ranked = { id: string; highlight_rank?: number | null; image?: string | null; created_at?: string }

const hasImage = (project: Ranked) => !!project.image && project.image !== "/no-image.jpg"

/** The projects an admin marked 1, 2, or 3, in that order. An empty list means nothing was checked. */
export function selectFeaturedProjects<T extends Ranked>(projects: T[]): T[] {
  return projects
    .filter((project) => project.highlight_rank === 1 || project.highlight_rank === 2 || project.highlight_rank === 3)
    .sort((a, b) => (a.highlight_rank ?? 0) - (b.highlight_rank ?? 0))
}

/** Home cards: the checked projects first, then the newest ones that have a screenshot, up to six. */
export function homeProjectCards<T extends Ranked>(projects: T[]): T[] {
  const featured = selectFeaturedProjects(projects)
  const seen = new Set(featured.map((project) => project.id))
  const fill = projects
    .filter((project) => !seen.has(project.id) && hasImage(project))
    .sort((a, b) => (b.created_at ?? "").localeCompare(a.created_at ?? ""))
  return [...featured, ...fill].slice(0, HOME_COUNT)
}
