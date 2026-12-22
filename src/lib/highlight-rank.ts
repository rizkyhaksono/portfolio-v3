export const HIGHLIGHT_RANKS = [1, 2, 3] as const
export type HighlightRank = (typeof HIGHLIGHT_RANKS)[number]

export type HighlightRow = { id: string; highlight_rank: number | null }

/** Whether a project may take this rank. A refusal leaves every existing rank as it is. */
export function checkHighlightRank(
  rows: readonly HighlightRow[],
  id: string,
  next: number | null,
): { ok: true } | { ok: false; error: string } {
  if (next === null) return { ok: true }
  if (!HIGHLIGHT_RANKS.includes(next as HighlightRank)) {
    return { ok: false, error: "Highlight order is 1, 2, or 3." }
  }
  const others = rows.filter((row) => row.id !== id && row.highlight_rank != null)
  if (others.length >= HIGHLIGHT_RANKS.length && !rows.some((row) => row.id === id && row.highlight_rank != null)) {
    return { ok: false, error: "Three projects are already highlighted. Uncheck one first." }
  }
  if (others.some((row) => row.highlight_rank === next)) {
    return { ok: false, error: `Place ${next} is already taken. Uncheck that project first.` }
  }
  return { ok: true }
}
