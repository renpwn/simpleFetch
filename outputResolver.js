export async function resolveOutput(response, options = {}) {
  const { output = "text" } = options

  if (!response) return null

  if (output === "stream") {
    return response.body || response
  }

  if (output === "buffer") {
    if (response.arrayBuffer) {
      return Buffer.from(await response.arrayBuffer())
    }
    return Buffer.from(response)
  }

  if (output === "json") {
    if (typeof response.json === "function") {
      return response.json()
    }
    return typeof response === "string"
      ? JSON.parse(response)
      : response
  }

  // default: text
  if (typeof response.text === "function") {
    return response.text()
  }

  return String(response)
}