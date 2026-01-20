import { nativeFetch } from "./engines/native.js"
import { axiosFetch } from "./engines/axios.js"
import { axiosCookieFetch } from "./engines/axiosCookie.js"
import { puppeteerFetch, isPuppeteerAvailable } from "./engines/puppeteer.js"

export async function selectEngines(engine, options) {
  if (engine !== "auto") {
    return [resolveEngine(engine)]
  }

  const chain = [nativeFetch, axiosFetch, axiosCookieFetch]

  if (await isPuppeteerAvailable()) {
    chain.push(puppeteerFetch)
  }

  return chain
}

function resolveEngine(name) {
  switch (name) {
    case "native": return nativeFetch
    case "axios": return axiosFetch
    case "axios-cookie": return axiosCookieFetch
    case "puppeteer": return puppeteerFetch
    default:
      throw new Error(`Unknown engine: ${name}`)
  }
}