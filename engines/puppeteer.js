import { EngineNotAvailableError } from "../errors/EngineNotAvailableError.js"

let available = null

export async function isPuppeteerAvailable() {
  if (available !== null) return available
  try {
    await import("puppeteer")
    available = true
  } catch {
    available = false
  }
  return available
}

export function puppeteerInstallError() {
  return new EngineNotAvailableError(
    "puppeteer",
    "puppeteer"
  )
}

export async function puppeteerFetch() {
  throw puppeteerInstallError()
}

puppeteerFetch.engineName = "puppeteer"
puppeteerFetch.supports = ["text"]