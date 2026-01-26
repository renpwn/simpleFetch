import axios from "axios"
import { wrapper } from "axios-cookiejar-support"
import { CookieJar } from "tough-cookie"
import { EngineNotAvailableError } from "../errors/EngineNotAvailableError.js"

const jar = new CookieJar()
const client = wrapper(axios.default.create({ jar }));

export async function isAxiosCookieAvailable() {
  try {
    await import("axios-cookiejar-support")
    await import("tough-cookie")
    return true
  } catch {
    return false
  }
}

export function axiosCookieInstallError() {
  return new EngineNotAvailableError(
    "axios-cookie",
    "axios-cookiejar-support tough-cookie"
  )
}

export async function axiosCookieFetch(url, options = {}) {
  const res = await client.get(url, {
    headers: options.headers,
    timeout: options.timeout,
    responseType:
      options.output === "stream"
        ? "stream"
        : options.output === "buffer"
        ? "arraybuffer"
        : "text"
  })
  return res.data
}

axiosCookieFetch.engineName = "axiosCookie"
axiosCookieFetch.supports = ["text", "json", "buffer", "stream"]