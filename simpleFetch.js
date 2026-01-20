import { selectEngines } from "./engineSelector.js"
import { withRetry } from "./retryController.js"
import { resolveOutput } from "./outputResolver.js"

export async function simpleFetch(url, options = {}) {
  if (!url || typeof url !== "string") {
    throw new Error("simpleFetch: url must be string")
  }

  const {
    engine = "auto",
    retries = 3,
    strict = false
  } = options

  const engines = await selectEngines(engine, options)

  const result = await withRetry(retries, async () => {
    for (const engineFn of engines) {
      try {
        const response = await engineFn(url, options)
        return await resolveOutput(response, options)
      } catch {
        continue
      }
    }
    throw new Error("All engines failed")
  })

  if (!result && strict) {
    throw new Error("simpleFetch failed (strict mode)")
  }

  return result
}