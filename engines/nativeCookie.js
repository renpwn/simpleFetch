import { CookieJar } from "tough-cookie"
import { EngineNotAvailableError } from "../errors/EngineNotAvailableError.js"
import { isNativeFetchAvailable } from "../isNativeAvailable.js"

const jar = new CookieJar()

export async function isNativeCookieAvailable() {
  if(!isNativeFetchAvailable) return false
  try {
    await import("tough-cookie")
    return true
  } catch {
    return false
  }
}

export function nativeCookieInstallError() {
  return new EngineNotAvailableError(
    "nativeCookie",
    "tough-cookie"
  )
}

export async function nativeCookieFetch(url, options = {}, signal) {
  const headers = new Headers(options.headers || {})

  // 1️⃣ attach cookie
  const cookie = await jar.getCookieString(url)
  if (cookie) {
    headers.set("cookie", cookie)
  }

  const res = await fetch(url, {
    headers,
    signal: signal ?? (
      options.timeout
        ? AbortSignal.timeout(options.timeout)
        : undefined
    )
  })

  // 2️⃣ store set-cookie
  const setCookie = res.headers.get("set-cookie")
  if (setCookie) {
    await jar.setCookie(setCookie, url)
  }

  if (!res.ok) {
    throw new Error(`native-cookie fetch failed: ${res.status}`)
  }

  return res
}

nativeCookieFetch.engineName = "nativeCookie"
nativeCookieFetch.supports = ["text", "json", "stream"]