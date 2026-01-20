import axios from "axios"
import { CookieJar } from "tough-cookie"
import { wrapper } from "axios-cookiejar-support"

let client = null

function getClient() {
  if (!client) {
    const jar = new CookieJar()
    client = wrapper(
      axios.create({
        jar,
        timeout: 20000,
        maxRedirects: 10
      })
    )
  }
  return client
}

export async function axiosCookieFetch(url, options = {}) {
  const res = await getClient().get(url, {
    headers: options.headers,
    responseType:
      options.output === "stream" ? "stream" :
      options.output === "buffer" ? "arraybuffer" :
      "text"
  })

  return res.data
}