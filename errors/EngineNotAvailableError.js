import { SimpleFetchError } from "./SimpleFetchError.js"

export class EngineNotAvailableError extends SimpleFetchError {
  constructor(engine, installHint) {
    super(
      [
        `simpleFetch: "${engine}" engine is not available.`,
        "",
        "To enable this engine, install:",
        `  npm i ${installHint}`
      ].join("\n")
    )

    this.name = "EngineNotAvailableError"
    this.engine = engine
    this.installHint =` npm i ${installHint}`
  }
}