import "server-only";

import { cache } from "react";
import { supabaseUser } from "@/supabase/server";

type projectType = {
  id: string;
  title: string;
  description: string;
  url: string;
  created_at: string;
  updated_at: string;
  image: string | null;
  source_code: string | null;
  highlight_rank: number | null;
};

const COLUMNS = "id, title, description, url, source_code, image, created_at, updated_at";

/** Newest first. Wrapped in `cache()` so metadata, page and previous / next share one query per request. */
export const getAllProject = cache(async () => {
  const ranked = await supabaseUser
    .from("projects")
    .select(`${COLUMNS}, highlight_rank`)
    .order("created_at", { ascending: false })
    .abortSignal(AbortSignal.timeout(4000));

  const result = ranked.error
    ? await supabaseUser.from("projects").select(COLUMNS).order("created_at", { ascending: false }).abortSignal(AbortSignal.timeout(4000))
    : ranked;

  return ((result.data ?? []) as projectType[]).map((project) => ({ ...project, highlight_rank: project.highlight_rank ?? null }));
});
