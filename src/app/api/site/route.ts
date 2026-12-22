import { getSiteSettings } from "@/lib/site-settings"

export const dynamic = "force-dynamic"

/** Public site copy for client components. No secrets. */
export async function GET() {
  const settings = await getSiteSettings()
  return Response.json({
    resumeUrl: settings.source === "database" ? settings.resumeUrl : settings.resumeUrl,
    role: settings.role,
    location: settings.location,
    bio: settings.bio,
    email: settings.email,
    githubUrl: settings.githubUrl,
    linkedinUrl: settings.linkedinUrl,
    source: settings.source,
  })
}
