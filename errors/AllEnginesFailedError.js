import { SimpleFetchError } from "./SimpleFetchError.js"

export class AllEnginesFailedError extends SimpleFetchError {
  constructor(errors = []) {
    super("simpleFetch: all engines failed")
    this.name = "AllEnginesFailedError"
    this.errors = errors
  }
}