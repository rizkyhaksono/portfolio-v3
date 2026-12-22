/** The copy the site shows until a site_settings row exists. The SQL seed uses the same words. */
export const SITE_DEFAULTS = {
  resumeUrl: "https://drive.google.com/drive/folders/1JRikr6zmTgyCznbtEgFto78ZHt8NdJMT?usp=sharing",
  role: "Senior AI engineer at Sarana AI",
  location: "Malang, East Java",
  bio: [
    "Senior AI engineer at Sarana AI in Malang, East Java, building LLM systems for production: retrieval and embeddings, MCP integrations, and agents that run on AWS.",
    "I ship end-to-end products in Next.js, Go and Python, from Info Pangan Jakarta, the city's official food price monitor, to platforms for Adaro and Biofarma, with CI/CD I can rely on.",
    "I studied informatics at Universitas Muhammadiyah Malang and graduated cum laude.",
  ].join("\n\n"),
  email: "mrizkyhaksono@gmail.com",
  githubUrl: "https://github.com/rizkyhaksono",
  linkedinUrl: "https://linkedin.com/in/rizkyhaksono",
} as const

export type SiteSettings = {
  resumeUrl: string
  role: string
  location: string
  bio: string
  email: string
  githubUrl: string
  linkedinUrl: string
  /** `database` means an empty resume URL is intentional and the CV link stays hidden. */
  source: "database" | "defaults"
}

export const defaultSiteSettings = (): SiteSettings => ({ ...SITE_DEFAULTS, source: "defaults" })

/** http(s) only. Empty is allowed and means "no CV link". */
export function publicHttpUrl(value: string): boolean {
  if (value === "") return true
  try {
    const url = new URL(value)
    return url.protocol === "https:" || url.protocol === "http:"
  } catch {
    return false
  }
}
