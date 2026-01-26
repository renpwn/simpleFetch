export async function nativeFetch(url, options = {}, signal) {
  const res = await fetch(url, {
    headers: options.headers,
    timeout: options.timeout,
    signal: signal ?? (
      options.timeout
        ? AbortSignal.timeout(options.timeout)
        : undefined
    )
  })

  if (!res.ok) {
    throw new Error(`native fetch failed: ${res.status}`)
  }

  return res
}

nativeFetch.engineName = "native"
nativeFetch.supports = ["text", "json", "stream"]