const sleep = ms => new Promise(r => setTimeout(r, ms))

export async function withRetry(retries, fn) {
  let lastError

  for (let i = 1; i <= retries + 1; i++) {
    try {
      return await fn(i)
    } catch (err) {
      lastError = err
      if (i <= retries) {
        await sleep(300 * i)
      }
    }
  }

  throw lastError
}