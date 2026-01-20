const sleep = ms => new Promise(r => setTimeout(r, ms))

export async function withRetry(retries, fn, delay = i => 500 * i) {
  let lastError

  for (let i = 1; i <= retries; i++) {
    try {
      return await fn()
    } catch (err) {
      lastError = err
      if (i < retries) {
        await sleep(delay(i))
      }
    }
  }

  throw lastError
}