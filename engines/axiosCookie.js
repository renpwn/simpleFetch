import axios from "axios"
import { wrapper } from "axios-cookiejar-support"
import { CookieJar } from "tough-cookie"

const jar = new CookieJar()
const client = wrapper(axios.create({ jar, withCredentials: true }))

export async function isAxiosCookieAvailable() {
  try {
    await import("axios-cookiejar-support")
    await import("tough-cookie")
    return true
  } catch {
    return false
  }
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

axiosCookieFetch.engineName = "axios-cookie"
axiosCookieFetch.supports = ["text", "json", "buffer", "stream"]