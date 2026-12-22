"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { StatusLine } from "@/components/ui/status-line"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { SITE_DEFAULTS } from "@/lib/site-defaults"
import { getSiteSettingsClient, saveSiteSettingsClient } from "@/services/admin/client-services"

const httpUrl = z
  .string()
  .trim()
  .refine((value) => value === "" || /^https?:\/\//i.test(value), "Use a full address, starting with https://.")

const schema = z.object({
  resume_url: httpUrl,
  role: z.string().trim().min(2, "The role needs at least 2 characters."),
  location: z.string().trim().min(2, "The place needs at least 2 characters."),
  bio: z.string().trim().min(2, "The bio needs at least 2 characters."),
  email: z.string().trim().email("Use a full email address."),
  github_url: httpUrl,
  linkedin_url: httpUrl,
})

type Values = z.infer<typeof schema>

const blank: Values = {
  resume_url: SITE_DEFAULTS.resumeUrl,
  role: SITE_DEFAULTS.role,
  location: SITE_DEFAULTS.location,
  bio: SITE_DEFAULTS.bio,
  email: SITE_DEFAULTS.email,
  github_url: SITE_DEFAULTS.githubUrl,
  linkedin_url: SITE_DEFAULTS.linkedinUrl,
}

/** The public copy that used to live in source files: the CV link, the intro, and the addresses. */
export function SiteCopyForm() {
  const [ready, setReady] = useState(false)
  const [missing, setMissing] = useState(false)
  const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues: blank })

  useEffect(() => {
    let current = true
    getSiteSettingsClient()
      .then((row) => {
        if (!current) return
        if (!row) setMissing(true)
        else {
          form.reset({
            resume_url: row.resume_url ?? "",
            role: row.role ?? "",
            location: row.location ?? "",
            bio: row.bio ?? "",
            email: row.email ?? "",
            github_url: row.github_url ?? "",
            linkedin_url: row.linkedin_url ?? "",
          })
        }
      })
      .catch(() => {
        if (current) setMissing(true)
      })
      .finally(() => {
        if (current) setReady(true)
      })
    return () => {
      current = false
    }
  }, [form])

  const onSubmit = async (values: Values) => {
    try {
      await saveSiteSettingsClient(values, missing)
      setMissing(false)
      toast.success("Site copy saved.")
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "The change was not saved.")
    }
  }

  if (!ready) return <StatusLine kind="loading">Loading the site copy…</StatusLine>

  return (
    <Form {...form}>
      <form noValidate onSubmit={form.handleSubmit(onSubmit)} className="grid gap-5">
        {missing && (
          <StatusLine kind="failed">
            The site settings row is not in the database yet. Run supabase/site-content.sql, then save.
          </StatusLine>
        )}
        <FormField
          control={form.control}
          name="resume_url"
          render={({ field }) => (
            <FormItem>
              <FormLabel>CV link</FormLabel>
              <FormDescription>Leave this empty to hide the CV link. Only an http or https address is kept.</FormDescription>
              <FormControl>
                <Input {...field} type="url" placeholder="https://drive.google.com/…" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {(
          [
            ["role", "Role"],
            ["location", "Based in"],
            ["email", "Email"],
            ["github_url", "GitHub"],
            ["linkedin_url", "LinkedIn"],
          ] as const
        ).map(([name, label]) => (
          <FormField
            key={name}
            control={form.control}
            name={name}
            render={({ field }) => (
              <FormItem>
                <FormLabel>{label}</FormLabel>
                <FormControl>
                  <Input {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        ))}
        <FormField
          control={form.control}
          name="bio"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Bio</FormLabel>
              <FormDescription>Blank lines start a new paragraph on the home page.</FormDescription>
              <FormControl>
                <Textarea {...field} rows={10} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Saving…" : "Save site copy"}
        </Button>
      </form>
    </Form>
  )
}
