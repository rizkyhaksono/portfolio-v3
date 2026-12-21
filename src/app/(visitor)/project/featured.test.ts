import { homeProjectCards, selectFeaturedProjects } from "./featured"

const project = (
  id: string,
  title: string,
  created_at: string,
  highlight_rank: number | null = null,
  image: string | null = "/shot.png",
) => ({ id, title, created_at, highlight_rank, image })

describe("selectFeaturedProjects", () => {
  const all = [
    project("1", "Renamed water platform", "2024-01-01", 3),
    project("2", "Side thing", "2026-03-01"),
    project("3", "Info Pangan Jakarta", "2023-01-01", 2),
    project("6", "Draftly", "2026-12-01", 1),
  ]

  it("orders the checked projects 1, then 2, then 3, even after a title changes", () => {
    expect(selectFeaturedProjects(all).map((item) => item.id)).toEqual(["6", "3", "1"])
  })

  it("returns nothing when no project is checked, so the page does not invent a hand-picked group", () => {
    expect(selectFeaturedProjects(all.map((item) => ({ ...item, highlight_rank: null })))).toEqual([])
  })
})

describe("homeProjectCards", () => {
  it("keeps the checked projects first and fills the rest with the newest screenshots", () => {
    const projects = [
      project("old", "Old", "2020-01-01", null, "/old.png"),
      project("new", "New", "2026-01-01", null, "/new.png"),
      project("bare", "Bare", "2026-06-01", null, null),
      project("picked", "Picked", "2019-01-01", 1, null),
    ]
    expect(homeProjectCards(projects).map((item) => item.id)).toEqual(["picked", "new", "old"])
  })
})
