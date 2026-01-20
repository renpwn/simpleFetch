import axios from "axios"

const client = axios.create({
  timeout: 20000,
  maxRedirects: 10
})

export async function axiosFetch(url, options = {}) {
  const res = await client.get(url, {
    headers: options.headers,
    responseType:
      options.output === "stream" ? "stream" :
      options.output === "buffer" ? "arraybuffer" :
      "text"
  })

  return res.data
}