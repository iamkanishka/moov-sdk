import { isTransientError, retryAfterMs } from "../errors.js";

export interface RetryConfig {
  maxAttempts: number;
  baseDelayMs: number;
  maxDelayMs: number;
  onRetry?: (attempt: number, delayMs: number, err: unknown) => void;
}

export function defaultRetryConfig(): RetryConfig {
  return {
    maxAttempts: 4, // 1 initial + 3 retries
    baseDelayMs: 250,
    maxDelayMs: 8000,
  };
}

/**
 * Executes fn, retrying transient errors with exponential backoff and full
 * jitter. Returns the first successful result, or throws the last error
 * once all attempts are exhausted.
 */
export async function withRetry<T>(
  fn: () => Promise<T>,
  cfg: RetryConfig,
  signal?: AbortSignal,
): Promise<T> {
  for (let attempt = 1; attempt <= cfg.maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (!isTransientError(err) || attempt === cfg.maxAttempts) {
        throw err;
      }
      const delay = jitteredDelay(err, attempt, cfg.baseDelayMs, cfg.maxDelayMs);
      cfg.onRetry?.(attempt, delay, err);
      await sleep(delay, signal);
    }
  }
  // Unreachable: the loop always returns or throws.
  throw new Error("moov: retry loop exhausted without a result");
}

/**
 * Returns the sleep duration (ms) before the next retry attempt. If the
 * error carries a Retry-After hint (from Moov's response), that takes
 * precedence. Otherwise: uniform jitter in [0, min(base*2^(attempt-1), max)].
 */
export function jitteredDelay(
  err: unknown,
  attempt: number,
  baseDelayMs: number,
  maxDelayMs: number,
): number {
  const ra = retryAfterMs(err);
  if (ra > 0) return ra;
  const exp = baseDelayMs * Math.pow(2, attempt - 1);
  const cap = Math.min(exp, maxDelayMs);
  return Math.floor(Math.random() * (cap + 1));
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason ?? new DOMException("Aborted", "AbortError"));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(signal.reason ?? new DOMException("Aborted", "AbortError"));
      },
      { once: true },
    );
  });
}
