export class SimpleFetchError extends Error {
  constructor(message) {
    super(message)
    this.name = "SimpleFetchError"
  }
}