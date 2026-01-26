import { nativeFetch } from "./engines/native.js"
import { 
  nativeCookieFetch,
  isNativeCookieAvailable,
  nativeCookieInstallError
} from "./engines/nativeCookie.js"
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
import { isNativeFetchAvailable } from "./isNativeAvailable.js"

export async function selectEngines(engine, options) {
  if (engine !== "auto") {
    return [await resolveExplicitEngine(engine)]
  }

  const chain = []
  
  if(isNativeFetchAvailable){
    chain.push(nativeFetch)
  }
  
  if (await isNativeCookieAvailable()) {
    chain.push(nativeCookieFetch)
  }
  
  chain.push(axiosFetch)

  if (await isAxiosCookieAvailable()) {
    chain.push(axiosCookieFetch)
  }

  if (await isPuppeteerAvailable()) {
    chain.push(puppeteerFetch)
  }

  return chain
}

async function resolveExplicitEngine(engine) {
  switch (engine) {
    case "native":
      return await nativeFetch
      
    case "nativeCookie":
      if(await isNativeCookieAvailable()){
        return await nativeCookieFetch
      }

    case "axios":
      return await axiosFetch

    case "axiosCookie":
      if (await isAxiosCookieAvailable()) {
        return await axiosCookieFetch
      }
      throw axiosCookieInstallError()

    case "puppeteer":
      if (await isPuppeteerAvailable()) {
        return await puppeteerFetch
      }
      throw puppeteerInstallError()

    default:
      throw new InvalidEngineError(engine)
  }
}