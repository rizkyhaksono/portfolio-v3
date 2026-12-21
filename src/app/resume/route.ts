import { getSiteSettings } from "@/lib/site-settings"

export const dynamic = "force-dynamic"

/** Sends the visitor to the CV address saved in admin. A blank address has no redirect. */
export async function GET() {
  const settings = await getSiteSettings()
  if (settings.source === "database" && !settings.resumeUrl) {
    return new Response("No CV link is set.", { status: 404 })
  }
  if (!settings.resumeUrl) return new Response("No CV link is set.", { status: 404 })
  return Response.redirect(settings.resumeUrl, 302)
}
