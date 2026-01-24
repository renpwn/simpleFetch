import { SimpleFetchError } from "./SimpleFetchError.js"

export class InvalidEngineError extends SimpleFetchError {
  constructor(engine) {
    super(`simpleFetch: unknown engine "${engine}"`)
    this.name = "InvalidEngineError"
    this.engine = engine
  }
}