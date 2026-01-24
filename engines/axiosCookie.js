import { EngineNotAvailableError } from "../errors/EngineNotAvailableError.js"

let available = null

export async function isAxiosCookieAvailable() {
  if (available !== null) return available
  try {
    await import("axios-cookiejar-support")
    await import("tough-cookie")
    available = true
  } catch {
    available = false
  }
  return available
}

export function axiosCookieInstallError() {
  return new EngineNotAvailableError(
    "axios-cookie",
    "axios-cookiejar-support tough-cookie"
  )
}

export async function axiosCookieFetch() {
  throw axiosCookieInstallError()
}

axiosCookieFetch.engineName = "axios-cookie"
axiosCookieFetch.supports = ["text", "json", "buffer", "stream"]