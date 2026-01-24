/// <reference types="node" />

/* =========================
 * Core Types
 * ========================= */

export type FetchOutput =
  | "text"
  | "json"
  | "buffer"
  | "stream"

export type FetchEngine =
  | "native"
  | "axios"
  | "axios-cookie"
  | "puppeteer"
  | "auto"

/**
 * Raw data returned by simpleFetch
 */
export type FetchResult =
  | string
  | Buffer
  | NodeJS.ReadableStream
  | object

/**
 * Hook called on every engine attempt
 */
export interface FetchAttemptInfo {
  engine: string
  attempt: number
}

/**
 * Options for simpleFetch
 */
export interface SimpleFetchOptions {
  /**
   * Fetch engine to use
   * @default "auto"
   */
  engine?: FetchEngine

  /**
   * Output format
   * @default "text"
   */
  output?: FetchOutput

  /**
   * Request headers
   */
  headers?: Record<string, string>

  /**
   * Timeout in milliseconds
   * If omitted, engine default is used
   */
  timeout?: number

  /**
   * Retry count
   * - explicit engine: default 0
   * - auto mode: default 1 per engine
   */
  retries?: number

  /**
   * Abort signal for cancellation
   */
  signal?: AbortSignal

  /**
   * Observability hook
   * Called on every engine attempt
   */
  onAttempt?: (info: FetchAttemptInfo) => void
}

/* =========================
 * Main API
 * ========================= */

/**
 * Fetch data from network using selected engine(s)
 *
 * Success → returns data
 * Error   → throws Error
 */
export function simpleFetch(
  url: string,
  options?: SimpleFetchOptions
): Promise<FetchResult>

/* =========================
 * Error Classes
 * ========================= */

/**
 * Base error class for simpleFetch
 */
export class SimpleFetchError extends Error {
  name: "SimpleFetchError"
}

/**
 * Thrown when requested engine dependency is not installed
 */
export class EngineNotAvailableError extends SimpleFetchError {
  name: "EngineNotAvailableError"

  /**
   * Engine name
   */
  engine: string

  /**
   * Installation hint (copy-paste ready)
   * Example: "npm i puppeteer"
   */
  installHint: string
}

/**
 * Thrown when engine name is invalid
 */
export class InvalidEngineError extends SimpleFetchError {
  name: "InvalidEngineError"

  /**
   * Invalid engine name
   */
  engine: string
}

/**
 * Thrown when auto mode fails on all engines
 */
export class AllEnginesFailedError extends SimpleFetchError {
  name: "AllEnginesFailedError"

  /**
   * Errors per engine attempt
   */
  errors: Array<{
    engine: string
    error: Error
  }>
}