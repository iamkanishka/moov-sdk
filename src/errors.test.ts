import { describe, expect, it } from "vitest";
import {
  apiErrorFromResponse,
  isConflict,
  isForbidden,
  isNotFound,
  isRateLimited,
  isTransientError,
  isUnauthorized,
  isValidationError,
  MoovAPIError,
  MoovDecodeError,
  MoovNetworkError,
} from "./errors.js";

function jsonResponse(
  status: number,
  body: unknown,
  headers: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), { status, headers });
}

describe("apiErrorFromResponse", () => {
  it("extracts the error message, status, and type from the body", async () => {
    const res = jsonResponse(404, { error: "account not found" });
    const err = await apiErrorFromResponse(res);
    expect(err).toBeInstanceOf(MoovAPIError);
    expect(err.statusCode).toBe(404);
    expect(err.errorType).toBe("not_found");
    expect(err.message).toContain("account not found");
  });

  it("falls back to a generic message when the body has no error field", async () => {
    const res = jsonResponse(500, {});
    const err = await apiErrorFromResponse(res);
    expect(err.errorType).toBe("server_error");
    expect(err.message).toContain("Moov experienced an internal error");
  });

  it("handles a non-JSON body without throwing", async () => {
    const res = new Response("not json", { status: 502 });
    const err = await apiErrorFromResponse(res);
    expect(err.statusCode).toBe(502);
    expect(err.errorType).toBe("server_error");
  });

  it("captures the x-request-id header", async () => {
    const res = jsonResponse(400, { error: "bad" }, { "x-request-id": "req_123" });
    const err = await apiErrorFromResponse(res);
    expect(err.requestID).toBe("req_123");
  });

  it("parses a Retry-After header in seconds into milliseconds", async () => {
    const res = jsonResponse(429, {}, { "retry-after": "2" });
    const err = await apiErrorFromResponse(res);
    expect(err.retryAfterMs).toBe(2000);
  });

  it("parses a millisecond retry hint embedded in the error message", async () => {
    const res = jsonResponse(429, { error: "retry after 750 ms" });
    const err = await apiErrorFromResponse(res);
    expect(err.retryAfterMs).toBe(750);
  });
});

describe("isTransient", () => {
  it("marks 429/5xx/504 API errors as transient", () => {
    expect(
      new MoovAPIError({ statusCode: 429, errorType: "too_many_requests", message: "x" })
        .isTransient,
    ).toBe(true);
    expect(
      new MoovAPIError({ statusCode: 500, errorType: "server_error", message: "x" }).isTransient,
    ).toBe(true);
    expect(
      new MoovAPIError({ statusCode: 400, errorType: "bad_request", message: "x" }).isTransient,
    ).toBe(false);
  });

  it("marks network errors as always transient", () => {
    expect(isTransientError(new MoovNetworkError(new Error("boom")))).toBe(true);
  });

  it("marks decode errors as never transient", () => {
    expect(isTransientError(new MoovDecodeError(new Error("boom")))).toBe(false);
  });

  it("returns false for non-Moov errors", () => {
    expect(isTransientError(new Error("plain"))).toBe(false);
  });
});

describe("type guards", () => {
  const make = (statusCode: number) =>
    new MoovAPIError({ statusCode, errorType: "unknown", message: "x" });

  it("isNotFound matches only 404", () => {
    expect(isNotFound(make(404))).toBe(true);
    expect(isNotFound(make(400))).toBe(false);
  });
  it("isUnauthorized matches only 401", () => {
    expect(isUnauthorized(make(401))).toBe(true);
  });
  it("isForbidden matches only 403", () => {
    expect(isForbidden(make(403))).toBe(true);
  });
  it("isConflict matches only 409", () => {
    expect(isConflict(make(409))).toBe(true);
  });
  it("isValidationError matches 400 and 422", () => {
    expect(isValidationError(make(400))).toBe(true);
    expect(isValidationError(make(422))).toBe(true);
    expect(isValidationError(make(404))).toBe(false);
  });
  it("isRateLimited matches only 429", () => {
    expect(isRateLimited(make(429))).toBe(true);
  });
});
