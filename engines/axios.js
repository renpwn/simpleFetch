import axios from "axios"

const client = axios.create({
  maxRedirects: 10
})

export async function axiosFetch(url, options = {}, signal) {
  const res = await client.get(url, {
    headers: options.headers,
    timeout: options.timeout,
    responseType:
      options.output === "stream"
        ? "stream"
        : options.output === "buffer"
        ? "arraybuffer"
        : "text",
    signal
  })

  return res.data
}

axiosFetch.engineName = "axios"
axiosFetch.supports = ["text", "json", "buffer", "stream"]