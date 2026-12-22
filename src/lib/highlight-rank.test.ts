import { checkHighlightRank } from "./highlight-rank"
import { publicHttpUrl } from "./site-defaults"

const rows = [
  { id: "a", highlight_rank: 1 },
  { id: "b", highlight_rank: 2 },
  { id: "c", highlight_rank: 3 },
]

describe("checkHighlightRank", () => {
  it("refuses a fourth project and leaves the three ranks untouched", () => {
    const result = checkHighlightRank(rows, "d", 1)
    expect(result).toEqual({ ok: false, error: "Three projects are already highlighted. Uncheck one first." })
    expect(rows.map((row) => row.highlight_rank)).toEqual([1, 2, 3])
  })

  it("refuses a place that another project already holds", () => {
    expect(checkHighlightRank([{ id: "a", highlight_rank: 1 }], "b", 1).ok).toBe(false)
  })

  it("lets a project leave the list", () => {
    expect(checkHighlightRank(rows, "a", null)).toEqual({ ok: true })
  })

  it("refuses an order outside 1, 2, or 3", () => {
    expect(checkHighlightRank([], "a", 4).ok).toBe(false)
  })
})

describe("publicHttpUrl", () => {
  it("accepts an empty CV and an https address", () => {
    expect(publicHttpUrl("")).toBe(true)
    expect(publicHttpUrl("https://drive.google.com/file/d/abc")).toBe(true)
  })

  it("rejects a script URL", () => {
    expect(publicHttpUrl("javascript:alert(1)")).toBe(false)
  })
})
