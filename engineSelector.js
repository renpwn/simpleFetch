import { nativeFetch } from "./engines/native.js"
import { axiosFetch } from "./engines/axios.js"
import {
  axiosCookieFetch,
  isAxiosCookieAvailable,
  axiosCookieInstallError
} from "./engines/axiosCookie.js"
import {
  puppeteerFetch,
  isPuppeteerAvailable,
  puppeteerInstallError
} from "./engines/puppeteer.js"
import { InvalidEngineError } from "./errors/InvalidEngineError.js"

export async function selectEngines(engine, options) {
  if (engine !== "auto") {
    return [resolveExplicitEngine(engine)]
  }

  const chain = [nativeFetch, axiosFetch]

  if (await isAxiosCookieAvailable()) {
    chain.push(axiosCookieFetch)
  }

  if (await isPuppeteerAvailable()) {
    chain.push(puppeteerFetch)
  }

  return chain
}

function resolveExplicitEngine(engine) {
  switch (engine) {
    case "native":
      return nativeFetch
    case "axios":
      return axiosFetch
    case "axios-cookie":
      throw axiosCookieInstallError()
    case "puppeteer":
      throw puppeteerInstallError()
    default:
      throw new InvalidEngineError(engine)
  }
}