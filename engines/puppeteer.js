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

export async function puppeteerFetch(url, options = {}) {
  if (!(await isPuppeteerAvailable())) {
    throw new Error("Puppeteer not installed")
  }

  const puppeteer = (await import("puppeteer")).default

  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  })

  const page = await browser.newPage()

  if (options.userAgent) {
    await page.setUserAgent(options.userAgent)
  }

  await page.goto(url, {
    waitUntil: options.waitUntil || "networkidle2",
    timeout: options.timeout || 30000
  })

  const html = await page.content()
  await browser.close()

  return html
}