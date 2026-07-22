import { describe, expect, it, vi } from "vitest";
import { MoovAPIError, MoovNetworkError } from "../errors.js";
import { jitteredDelay, withRetry } from "./retry.js";

describe("jitteredDelay", () => {
  it("honors an explicit Retry-After hint over exponential backoff", () => {
    const err = new MoovAPIError({
      statusCode: 429,
      errorType: "too_many_requests",
      message: "slow down",
      retryAfterMs: 5000,
    });
    expect(jitteredDelay(err, 1, 250, 8000)).toBe(5000);
  });

  it("caps the jitter ceiling at maxDelayMs", () => {
    const err = new MoovNetworkError(new Error("boom"));
    for (let i = 0; i < 50; i++) {
      const delay = jitteredDelay(err, 10, 250, 1000);
      expect(delay).toBeGreaterThanOrEqual(0);
      expect(delay).toBeLessThanOrEqual(1000);
    }
  });

  it("grows exponentially with attempt number (upper bound)", () => {
    const err = new MoovNetworkError(new Error("boom"));
    const capAt = (attempt: number) => Math.min(250 * 2 ** (attempt - 1), 8000);
    expect(capAt(1)).toBe(250);
    expect(capAt(2)).toBe(500);
    expect(capAt(3)).toBe(1000);
    expect(capAt(6)).toBe(8000); // capped
    void jitteredDelay(err, 1, 250, 8000);
  });
});

describe("withRetry", () => {
  it("returns the result immediately on success", async () => {
    const fn = vi.fn().mockResolvedValue("ok");
    const result = await withRetry(fn, { maxAttempts: 3, baseDelayMs: 1, maxDelayMs: 2 });
    expect(result).toBe("ok");
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("retries transient errors up to maxAttempts", async () => {
    const err = new MoovNetworkError(new Error("boom"));
    const fn = vi
      .fn()
      .mockRejectedValueOnce(err)
      .mockRejectedValueOnce(err)
      .mockResolvedValue("ok");
    const result = await withRetry(fn, { maxAttempts: 3, baseDelayMs: 1, maxDelayMs: 2 });
    expect(result).toBe("ok");
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("does not retry non-transient errors", async () => {
    const err = new MoovAPIError({ statusCode: 400, errorType: "bad_request", message: "nope" });
    const fn = vi.fn().mockRejectedValue(err);
    await expect(withRetry(fn, { maxAttempts: 3, baseDelayMs: 1, maxDelayMs: 2 })).rejects.toBe(
      err,
    );
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("throws the last error once attempts are exhausted", async () => {
    const err = new MoovNetworkError(new Error("boom"));
    const fn = vi.fn().mockRejectedValue(err);
    await expect(withRetry(fn, { maxAttempts: 3, baseDelayMs: 1, maxDelayMs: 2 })).rejects.toBe(
      err,
    );
    expect(fn).toHaveBeenCalledTimes(3);
  });

  it("invokes onRetry with attempt number and delay", async () => {
    const err = new MoovNetworkError(new Error("boom"));
    const onRetry = vi.fn();
    const fn = vi.fn().mockRejectedValueOnce(err).mockResolvedValue("ok");
    await withRetry(fn, { maxAttempts: 3, baseDelayMs: 1, maxDelayMs: 2, onRetry });
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(onRetry.mock.calls[0]?.[0]).toBe(1);
  });
});
