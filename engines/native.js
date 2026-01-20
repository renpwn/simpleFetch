export async function nativeFetch(url, options = {}) {
  const res = await fetch(url, {
    headers: options.headers,
    signal: AbortSignal.timeout(options.timeout || 20000)
  })

  if (!res.ok) {
    throw new Error(`Native fetch failed ${res.status}`)
  }

  return res
}