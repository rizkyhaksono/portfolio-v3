import "server-only"

import { supabaseUser } from "@/supabase/server"
import { defaultSiteSettings, type SiteSettings } from "@/lib/site-defaults"

type Row = {
  resume_url: string | null
  role: string | null
  location: string | null
  bio: string | null
  email: string | null
  github_url: string | null
  linkedin_url: string | null
}

/** The public site copy. A missing table uses the seeded defaults so the pages still render. */
export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const { data, error } = await supabaseUser
      .from("site_settings")
      .select("resume_url, role, location, bio, email, github_url, linkedin_url")
      .eq("id", 1)
      .maybeSingle()
    if (error || !data) return defaultSiteSettings()
    const row = data as Row
    return {
      resumeUrl: row.resume_url ?? "",
      role: row.role || defaultSiteSettings().role,
      location: row.location || defaultSiteSettings().location,
      bio: row.bio || defaultSiteSettings().bio,
      email: row.email || defaultSiteSettings().email,
      githubUrl: row.github_url || defaultSiteSettings().githubUrl,
      linkedinUrl: row.linkedin_url || defaultSiteSettings().linkedinUrl,
      source: "database",
    }
  } catch {
    return defaultSiteSettings()
  }
}
