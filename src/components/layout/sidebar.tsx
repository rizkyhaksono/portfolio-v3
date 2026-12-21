import { getSiteSettings } from "@/lib/site-settings"
import { SidebarNav } from "./sidebar-nav"

/** The desktop sidebar (lg and up): Notion's grey column with the page tree, fixed while the page scrolls; folds to icons. */
export async function Sidebar() {
  const settings = await getSiteSettings()
  return (
    <aside data-print-hide aria-label="Site" className="app-sidebar sticky top-0 hidden h-svh shrink-0 overflow-y-auto overflow-x-hidden bg-muted lg:block">
      <SidebarNav collapsible links={{ email: settings.email, github: settings.githubUrl, linkedin: settings.linkedinUrl }} />
    </aside>
  )
}
