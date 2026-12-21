import { InkLink } from "@/components/ui/ink-link"
import { MalangClock } from "@/components/ui/malang-clock"
import { appVersionLabel } from "@/lib/build-version"
import { getSiteSettings } from "@/lib/site-settings"
import { cn } from "@/lib/utils"

/** The end of a page: one quiet line with the year, the hour in Malang and the address. The sidebar holds the links. */
export default async function Footer({ className }: Readonly<{ className?: string }>) {
  const settings = await getSiteSettings()
  const version = appVersionLabel()
  return (
    <footer data-print-hide className={cn("pb-10", className)}>
      <div className="flex flex-wrap gap-x-4 gap-y-1 border-t border-border pt-4 text-caption text-muted-foreground">
        <p>
          © {new Date().getFullYear()} Rizky Haksono. <MalangClock />
          {version && <span className="ml-3">{version}</span>}
        </p>
        <p>
          <InkLink href={`mailto:${settings.email}`} event="email-click" eventData={{ area: "colophon" }} className="relative text-muted-foreground after:absolute after:-inset-3">
            {settings.email}
          </InkLink>
        </p>
      </div>
    </footer>
  )
}
