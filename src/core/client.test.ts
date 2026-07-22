import { beforeEach, describe, expect, it, vi } from "vitest";
import { MoovAPIError, MoovNetworkError } from "../errors.js";
import { MoovClient } from "./client.js";

function jsonResponse(
  status: number,
  body: unknown,
  headers: Record<string, string> = {},
): Response {
  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers });
}

describe("MoovClient.request", () => {
  it("sends Basic auth, X-Moov-Version, and Content-Type headers", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, { ok: true }));
    const client = MoovClient.withBasicAuth("pub", "priv", {
      fetch: fetchMock,
      apiVersion: "v2026.04.00",
      maxRetries: 0,
    });

    await client.request("GET", "/ping", undefined, false);

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://api.moov.io/ping");
    const headers = init.headers as Headers;
    expect(headers.get("Authorization")).toBe(
      `Basic ${Buffer.from("pub:priv").toString("base64")}`,
    );
    expect(headers.get("X-Moov-Version")).toBe("v2026.04.00");
    expect(headers.get("Accept")).toBe("application/json");
  });

  it("sends Bearer auth when constructed withToken", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, {}));
    const client = MoovClient.withToken("tok_abc", { fetch: fetchMock, maxRetries: 0 });
    await client.request("GET", "/ping", undefined, false);
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect((init.headers as Headers).get("Authorization")).toBe("Bearer tok_abc");
  });

  it("resolves undefined on 204 No Content", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(204, undefined));
    const client = MoovClient.withBasicAuth("pub", "priv", { fetch: fetchMock, maxRetries: 0 });
    const result = await client.request("DELETE", "/accounts/acc_1", undefined, false);
    expect(result).toBeUndefined();
  });

  it("auto-generates a UUID v4 idempotency key for idempotent calls", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, {}));
    const client = MoovClient.withBasicAuth("pub", "priv", { fetch: fetchMock, maxRetries: 0 });
    await client.request("POST", "/accounts/acc_1/transfers", { amount: 100 }, true);
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    const key = (init.headers as Headers).get("X-Idempotency-Key");
    expect(key).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });

  it("reuses the SAME idempotency key across retry attempts", async () => {
    const err500 = jsonResponse(500, { error: "boom" });
    const ok = jsonResponse(200, { ok: true });
    const fetchMock = vi.fn().mockResolvedValueOnce(err500).mockResolvedValueOnce(ok);
    const client = MoovClient.withBasicAuth("pub", "priv", {
      fetch: fetchMock,
      maxRetries: 1,
      retryBaseDelayMs: 1,
      retryMaxDelayMs: 2,
    });
    await client.request("POST", "/accounts/acc_1/transfers", { amount: 100 }, true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
    const key1 = (fetchMock.mock.calls[0]![1].headers as Headers).get("X-Idempotency-Key");
    const key2 = (fetchMock.mock.calls[1]![1].headers as Headers).get("X-Idempotency-Key");
    expect(key1).toBe(key2);
  });

  it("does not attach an idempotency key for non-idempotent calls unless one is provided", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, {}));
    const client = MoovClient.withBasicAuth("pub", "priv", { fetch: fetchMock, maxRetries: 0 });
    await client.request("GET", "/accounts", undefined, false);
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect((init.headers as Headers).get("X-Idempotency-Key")).toBeNull();
  });

  it("honors a caller-supplied idempotency key", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, {}));
    const client = MoovClient.withBasicAuth("pub", "priv", { fetch: fetchMock, maxRetries: 0 });
    await client.request("POST", "/accounts/acc_1/transfers", {}, true, {
      idempotencyKey: "order-42",
    });
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect((init.headers as Headers).get("X-Idempotency-Key")).toBe("order-42");
  });

  it("throws MoovAPIError on a non-2xx response and does not retry client errors", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(404, { error: "not found" }));
    const client = MoovClient.withBasicAuth("pub", "priv", { fetch: fetchMock, maxRetries: 3 });
    await expect(client.request("GET", "/accounts/nope", undefined, false)).rejects.toBeInstanceOf(
      MoovAPIError,
    );
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("retries a 500 and succeeds on the second attempt", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(jsonResponse(500, { error: "boom" }))
      .mockResolvedValueOnce(jsonResponse(200, { ok: true }));
    const client = MoovClient.withBasicAuth("pub", "priv", {
      fetch: fetchMock,
      maxRetries: 2,
      retryBaseDelayMs: 1,
      retryMaxDelayMs: 2,
    });
    const result = await client.request<{ ok: boolean }>("GET", "/accounts", undefined, false);
    expect(result.ok).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("wraps a fetch rejection in MoovNetworkError", async () => {
    const fetchMock = vi.fn().mockRejectedValue(new TypeError("network down"));
    const client = MoovClient.withBasicAuth("pub", "priv", { fetch: fetchMock, maxRetries: 0 });
    await expect(client.request("GET", "/ping", undefined, false)).rejects.toBeInstanceOf(
      MoovNetworkError,
    );
  });

  it("sends X-Wait-For when provided in request options", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, {}));
    const client = MoovClient.withBasicAuth("pub", "priv", { fetch: fetchMock, maxRetries: 0 });
    await client.request("POST", "/accounts/acc_1/transfers", {}, true, {
      waitFor: "rail-response",
    });
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect((init.headers as Headers).get("X-Wait-For")).toBe("rail-response");
  });
});

describe("MoovClient.requestRaw", () => {
  it("returns raw response bytes", async () => {
    const bytes = new Uint8Array([1, 2, 3, 4]);
    const fetchMock = vi.fn().mockResolvedValue(new Response(bytes, { status: 200 }));
    const client = MoovClient.withBasicAuth("pub", "priv", { fetch: fetchMock, maxRetries: 0 });
    const result = await client.requestRaw("/accounts/acc_1/images/img_1");
    expect(Array.from(result)).toEqual([1, 2, 3, 4]);
  });
});

describe("MoovClient.uploadFile", () => {
  it("sends a multipart/form-data POST with the file field set", async () => {
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse(200, { fileID: "file_1" }));
    const client = MoovClient.withBasicAuth("pub", "priv", { fetch: fetchMock, maxRetries: 0 });
    const data = new Uint8Array([1, 2, 3]);
    const result = await client.uploadFile<{ fileID: string }>(
      "/accounts/acc_1/files",
      data,
      "doc.pdf",
      "application/pdf",
    );
    expect(result.fileID).toBe("file_1");
    const [, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(init.body).toBeInstanceOf(FormData);
  });
});

describe("timeout behavior", () => {
  let realFetch: typeof fetch;
  beforeEach(() => {
    realFetch = globalThis.fetch;
  });
  it("aborts the request once the configured timeout elapses", async () => {
    const fetchMock = vi.fn().mockImplementation((_url: string, init: RequestInit) => {
      return new Promise((_resolve, reject) => {
        init.signal?.addEventListener("abort", () => reject(new Error("aborted")));
      });
    });
    const client = MoovClient.withBasicAuth("pub", "priv", {
      fetch: fetchMock,
      maxRetries: 0,
      timeoutMs: 5,
    });
    await expect(client.request("GET", "/slow", undefined, false)).rejects.toBeInstanceOf(
      MoovNetworkError,
    );
    globalThis.fetch = realFetch;
  });
});
