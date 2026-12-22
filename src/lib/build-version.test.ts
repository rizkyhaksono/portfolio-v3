import { appVersionLabel } from "./build-version"

describe("appVersionLabel", () => {
  const previous = { version: process.env.NEXT_PUBLIC_APP_VERSION, sha: process.env.NEXT_PUBLIC_GIT_SHA }

  afterEach(() => {
    process.env.NEXT_PUBLIC_APP_VERSION = previous.version
    process.env.NEXT_PUBLIC_GIT_SHA = previous.sha
  })

  it("joins the package version and a seven-character commit", () => {
    process.env.NEXT_PUBLIC_APP_VERSION = "1.9.2"
    process.env.NEXT_PUBLIC_GIT_SHA = "abc1234"
    expect(appVersionLabel()).toBe("v1.9.2 · abc1234")
    expect(appVersionLabel()).not.toMatch(/[0-9a-f]{40}/)
  })

  it("shows only the package version when the commit is missing or not seven hex characters", () => {
    process.env.NEXT_PUBLIC_APP_VERSION = "1.9.2"
    process.env.NEXT_PUBLIC_GIT_SHA = "not-a-sha"
    expect(appVersionLabel()).toBe("v1.9.2")
    delete process.env.NEXT_PUBLIC_GIT_SHA
    expect(appVersionLabel()).toBe("v1.9.2")
  })
})
