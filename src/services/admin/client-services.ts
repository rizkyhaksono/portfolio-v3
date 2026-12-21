// Client-side admin services for use in client components.
// Backend calls go through the same-origin /api/v3 proxy, which adds the session from its httpOnly cookie.
// Supports both Backend API (Prisma) and Supabase databases

const API = "/api/v3"
const JSON_HEADERS = { "Content-Type": "application/json" }
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
// The publishable key (sb_publishable_…; a legacy anon JWT also works). Browser-safe: RLS limits it to reads.
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// ==================== Types ====================

export type DataSource = "backend" | "supabase"

export interface BackendProject {
  id: string
  image: string
  title: string
  description: string
  content: string
  projectLink: string
  sourceCodeLink?: string
  isFeatured: boolean
  created_at: string
  updated_at: string
}

export interface SupabaseProject {
  id: string
  title: string
  description: string
  url: string | null
  source_code: string | null
  image: string | null
  highlight_rank: number | null
  created_at: string
  updated_at: string
}

export interface BackendWork {
  id: string
  logo: string
  jobTitle: string
  content: string
  instance: string
  instanceLink: string
  address: string
  duration: string
  created_at: string
  updated_at: string
}

export interface SupabaseCareer {
  id: string
  title: string
  subtitle: string
  duration: string
  image: string | null
  created_at: string
  updated_at: string
}

export interface BackendEducation {
  id: string
  logo: string
  instance: string
  content: string
  address: string
  duration: string
  created_at: string
  updated_at: string
}

export interface SupabaseEducation {
  id: string
  title: string
  subtitle: string
  duration: string
  image: string
  created_at: string
  updated_at: string
}

// ==================== Helpers ====================

function buildUrl(base: string, params: URLSearchParams): string {
  const queryString = params.toString()
  if (queryString) {
    return base + "?" + queryString
  }
  return base
}

// New-style keys are not JWTs and belong on `apikey` only; PostgREST then runs the request as anon.
function getSupabaseHeaders(): HeadersInit {
  return {
    "Content-Type": "application/json",
    apikey: SUPABASE_ANON_KEY || "",
  }
}

// Supabase WRITES go through our server-side admin API (service role + admin auth).
// Calling Supabase directly from the browser with the anon key makes RLS silently
// match 0 rows on UPDATE/DELETE — a 204 "success" that changes nothing.
async function adminSupabaseMutation<T>(path: string, method: "POST" | "PATCH" | "DELETE", body?: unknown): Promise<T> {
  const response = await fetch(`/api/admin/supabase/${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
  })
  const json = await response.json().catch(() => null)
  if (!response.ok) {
    throw new Error(json?.error || `Request failed: ${response.status}`)
  }
  return json.data as T
}

// ==================== Backend API Services (Prisma) ====================

// Project Services - Backend
export async function getProjectsClient(query?: { page?: number; limit?: number }) {
  const params = new URLSearchParams()
  if (query?.page) params.append("page", query.page.toString())
  if (query?.limit) params.append("limit", query.limit.toString())

  const url = buildUrl(`${API}/project`, params)
  const response = await fetch(url, {
    method: "GET",
    headers: JSON_HEADERS,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch projects: ${response.status}`)
  }

  return await response.json()
}

export async function createProjectClient(project: Omit<BackendProject, "id" | "created_at" | "updated_at">) {
  const response = await fetch(`${API}/project`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(project),
  })

  if (!response.ok) {
    throw new Error(`Failed to create project: ${response.status}`)
  }

  return await response.json()
}

export async function updateProjectClient(id: string, project: Partial<BackendProject>) {
  const response = await fetch(`${API}/project/${id}`, {
    method: "PATCH",
    headers: JSON_HEADERS,
    body: JSON.stringify(project),
  })

  if (!response.ok) {
    throw new Error(`Failed to update project: ${response.status}`)
  }

  return await response.json()
}

export async function deleteProjectClient(id: string) {
  const response = await fetch(`${API}/project/${id}`, {
    method: "DELETE",
    headers: JSON_HEADERS,
  })

  if (!response.ok) {
    throw new Error(`Failed to delete project: ${response.status}`)
  }

  return await response.json()
}

// Work Services - Backend
export async function getWorkClient(query?: { page?: number; limit?: number }) {
  const params = new URLSearchParams()
  if (query?.page) params.append("page", query.page.toString())
  if (query?.limit) params.append("limit", query.limit.toString())

  const url = buildUrl(`${API}/work`, params)
  const response = await fetch(url, {
    method: "GET",
    headers: JSON_HEADERS,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch work: ${response.status}`)
  }

  return await response.json()
}

export async function createWorkClient(work: Omit<BackendWork, "id" | "created_at" | "updated_at">) {
  const response = await fetch(`${API}/work`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(work),
  })

  if (!response.ok) {
    throw new Error(`Failed to create work: ${response.status}`)
  }

  return await response.json()
}

export async function updateWorkClient(id: string, work: Partial<BackendWork>) {
  const response = await fetch(`${API}/work/${id}`, {
    method: "PATCH",
    headers: JSON_HEADERS,
    body: JSON.stringify(work),
  })

  if (!response.ok) {
    throw new Error(`Failed to update work: ${response.status}`)
  }

  return await response.json()
}

export async function deleteWorkClient(id: string) {
  const response = await fetch(`${API}/work/${id}`, {
    method: "DELETE",
    headers: JSON_HEADERS,
  })

  if (!response.ok) {
    throw new Error(`Failed to delete work: ${response.status}`)
  }

  return await response.json()
}

// Education Services - Backend
export async function getEducationClient(query?: { page?: number; limit?: number }) {
  const params = new URLSearchParams()
  if (query?.page) params.append("page", query.page.toString())
  if (query?.limit) params.append("limit", query.limit.toString())

  const url = buildUrl(`${API}/education`, params)
  const response = await fetch(url, {
    method: "GET",
    headers: JSON_HEADERS,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch education: ${response.status}`)
  }

  return await response.json()
}

export async function createEducationClient(education: Omit<BackendEducation, "id" | "created_at" | "updated_at">) {
  const response = await fetch(`${API}/education`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(education),
  })

  if (!response.ok) {
    throw new Error(`Failed to create education: ${response.status}`)
  }

  return await response.json()
}

export async function updateEducationClient(id: string, education: Partial<BackendEducation>) {
  const response = await fetch(`${API}/education/${id}`, {
    method: "PATCH",
    headers: JSON_HEADERS,
    body: JSON.stringify(education),
  })

  if (!response.ok) {
    throw new Error(`Failed to update education: ${response.status}`)
  }

  return await response.json()
}

export async function deleteEducationClient(id: string) {
  const response = await fetch(`${API}/education/${id}`, {
    method: "DELETE",
    headers: JSON_HEADERS,
  })

  if (!response.ok) {
    throw new Error(`Failed to delete education: ${response.status}`)
  }

  return await response.json()
}

// User Services - Backend
export async function getCurrentUserClient() {
  const response = await fetch(`${API}/me`, {
    method: "GET",
    headers: JSON_HEADERS,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch user: ${response.status}`)
  }

  const json = await response.json()
  return json.data ?? json
}

export async function updateUserClient(
  id: string,
  data: { name?: string; email?: string; about?: string; location?: string; headline?: string }
) {
  const response = await fetch(`${API}/me/${id}`, {
    method: "PATCH",
    headers: JSON_HEADERS,
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`Failed to update user: ${response.status}`)
  }

  return await response.json()
}

export async function uploadAvatarClient(file: File) {
  const formData = new FormData()
  formData.append("file", file)
  const response = await fetch(`${API}/me/avatar`, { method: "POST", body: formData })

  if (!response.ok) {
    throw new Error(`Failed to upload avatar: ${response.status}`)
  }

  return await response.json()
}

export interface AdminSettings {
  website?: string | null
  emailNotifications: boolean
  pushNotifications: boolean
  weeklyDigest: boolean
  projectUpdates: boolean
  securityAlerts: boolean
  theme: string
  language: string
  timezone: string
}

export async function getAdminSettingsClient(): Promise<AdminSettings> {
  const response = await fetch(`${API}/me/settings`, {
    method: "GET",
    headers: JSON_HEADERS,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch settings: ${response.status}`)
  }

  const json = await response.json()
  return json.data
}

export async function updateAdminSettingsClient(data: Partial<AdminSettings>) {
  const response = await fetch(`${API}/me/settings`, {
    method: "PATCH",
    headers: JSON_HEADERS,
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error(`Failed to update settings: ${response.status}`)
  }

  return await response.json()
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  description: string
  content: string
  coverImage?: string | null
  published: boolean
  publishedAt?: string | null
  created_at: string
  updated_at: string
}

export async function getBlogPostsClient(publishedOnly = false) {
  const url = publishedOnly
    ? `${API}/blog?publishedOnly=true`
    : `${API}/blog`
  const response = await fetch(url, { method: "GET" })
  if (!response.ok) throw new Error(`Failed to fetch blog posts: ${response.status}`)
  const json = await response.json()
  return (json.data ?? []) as BlogPost[]
}

export async function createBlogPostClient(
  post: Omit<BlogPost, "id" | "created_at" | "updated_at" | "publishedAt">
) {
  const response = await fetch(`${API}/blog`, {
    method: "POST",
    headers: JSON_HEADERS,
    body: JSON.stringify(post),
  })
  if (!response.ok) throw new Error(`Failed to create blog post: ${response.status}`)
  return await response.json()
}

export async function updateBlogPostClient(id: string, post: Partial<BlogPost>) {
  const response = await fetch(`${API}/blog/${id}`, {
    method: "PATCH",
    headers: JSON_HEADERS,
    body: JSON.stringify(post),
  })
  if (!response.ok) throw new Error(`Failed to update blog post: ${response.status}`)
  return await response.json()
}

export async function deleteBlogPostClient(id: string) {
  const response = await fetch(`${API}/blog/${id}`, {
    method: "DELETE",
    headers: JSON_HEADERS,
  })
  if (!response.ok) throw new Error(`Failed to delete blog post: ${response.status}`)
  return await response.json()
}

export async function reindexPortfolioClient() {
  const response = await fetch(`${API}/ai/reindex`, {
    method: "POST",
    headers: JSON_HEADERS,
  })
  if (!response.ok) throw new Error(`Failed to reindex portfolio: ${response.status}`)
  return await response.json()
}

// ==================== Supabase Services ====================

// Project Services - Supabase
export async function getSupabaseProjectsClient() {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/projects?select=*&order=created_at.desc`, {
    method: "GET",
    headers: getSupabaseHeaders(),
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch Supabase projects: ${response.status}`)
  }

  return (await response.json()) as SupabaseProject[]
}

export async function createSupabaseProjectClient(project: Omit<SupabaseProject, "id" | "created_at" | "updated_at">) {
  return adminSupabaseMutation<SupabaseProject>("projects", "POST", project)
}

export async function updateSupabaseProjectClient(id: string, project: Partial<SupabaseProject>) {
  return adminSupabaseMutation<SupabaseProject>(`projects/${id}`, "PATCH", project)
}

export type SiteSettingsRow = {
  id: number
  resume_url: string
  role: string
  location: string
  bio: string
  email: string
  github_url: string
  linkedin_url: string
}

export async function getSiteSettingsClient(): Promise<SiteSettingsRow | null> {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/site_settings?id=eq.1&select=*`, {
    method: "GET",
    headers: getSupabaseHeaders(),
  })
  if (!response.ok) throw new Error(`Failed to fetch site settings: ${response.status}`)
  const rows = (await response.json()) as SiteSettingsRow[]
  return rows[0] ?? null
}

export async function saveSiteSettingsClient(values: Omit<SiteSettingsRow, "id">, create: boolean) {
  if (create) return adminSupabaseMutation<SiteSettingsRow>("site_settings", "POST", values)
  return adminSupabaseMutation<SiteSettingsRow>("site_settings/1", "PATCH", values)
}

export async function deleteSupabaseProjectClient(id: string) {
  await adminSupabaseMutation<SupabaseProject>(`projects/${id}`, "DELETE")
  return { success: true }
}

// Career Services - Supabase
export async function getSupabaseCareersClient() {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/career?select=*&order=created_at.asc`, {
    method: "GET",
    headers: getSupabaseHeaders(),
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch Supabase careers: ${response.status}`)
  }

  return (await response.json()) as SupabaseCareer[]
}

export async function createSupabaseCareerClient(career: Omit<SupabaseCareer, "id" | "created_at" | "updated_at">) {
  return adminSupabaseMutation<SupabaseCareer>("career", "POST", career)
}

export async function updateSupabaseCareerClient(id: string, career: Partial<SupabaseCareer>) {
  return adminSupabaseMutation<SupabaseCareer>(`career/${id}`, "PATCH", career)
}

export async function deleteSupabaseCareerClient(id: string) {
  await adminSupabaseMutation<SupabaseCareer>(`career/${id}`, "DELETE")
  return { success: true }
}

// Education Services - Supabase
export async function getSupabaseEducationsClient() {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/education?select=*&order=created_at.asc`, {
    method: "GET",
    headers: getSupabaseHeaders(),
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch Supabase educations: ${response.status}`)
  }

  return (await response.json()) as SupabaseEducation[]
}

export async function createSupabaseEducationClient(education: Omit<SupabaseEducation, "id" | "created_at" | "updated_at">) {
  return adminSupabaseMutation<SupabaseEducation>("education", "POST", education)
}

export async function updateSupabaseEducationClient(id: string, education: Partial<SupabaseEducation>) {
  return adminSupabaseMutation<SupabaseEducation>(`education/${id}`, "PATCH", education)
}

export async function deleteSupabaseEducationClient(id: string) {
  await adminSupabaseMutation<SupabaseEducation>(`education/${id}`, "DELETE")
  return { success: true }
}
