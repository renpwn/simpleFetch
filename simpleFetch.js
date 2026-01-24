import { selectEngines } from "./engineSelector.js"
import { resolveOutput } from "./outputResolver.js"
import { withRetry } from "./retryController.js"
import { AllEnginesFailedError } from "./errors/AllEnginesFailedError.js"

export async function simpleFetch(url, options = {}) {
  if (!url || typeof url !== "string") {
    throw new TypeError("simpleFetch: url must be a string")
  }

  const {
    engine = "auto",
    retries,
    onAttempt,
    signal
  } = options

  const engines = await selectEngines(engine, options)
  const errors = []

  for (const engineFn of engines) {
    const engineName = engineFn.engineName || "unknown"
    const maxRetry =
      engine === "auto"
        ? retries ?? 1        // auto: 1x per engine (default)
        : retries ?? 0        // explicit: no retry (default)

    try {
      const result = await withRetry(maxRetry, async (attempt) => {
        onAttempt?.({ engine: engineName, attempt })

        const response = await engineFn(url, options, signal)
        return resolveOutput(response, options)
      })

      return result
    } catch (err) {
      errors.push({ engine: engineName, error: err })
    }
  }

  throw new AllEnginesFailedError(errors)
}