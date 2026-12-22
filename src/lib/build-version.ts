/** Seven hex characters, or nothing. Never invents a commit. */
function shortCommit(): string {
  const fromEnv = (process.env.NEXT_PUBLIC_GIT_SHA || "").trim()
  return /^[0-9a-f]{7}$/i.test(fromEnv) ? fromEnv.toLowerCase() : ""
}

function packageVersion(): string {
  return process.env.NEXT_PUBLIC_APP_VERSION ?? ""
}

/** `v1.9.2 · a1b2c3d`, or just the package version when git is unavailable. */
export function appVersionLabel(): string {
  const version = packageVersion()
  const sha = shortCommit()
  if (version && sha) return `v${version} · ${sha}`
  return version ? `v${version}` : sha
}
