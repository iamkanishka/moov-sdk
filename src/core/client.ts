import { apiErrorFromResponse, MoovDecodeError, MoovNetworkError } from "../errors.js";
import { defaultRetryConfig, withRetry } from "./retry.js";
import { newUUID } from "./uuid.js";
import {
  BasicAuth,
  BearerAuth,
  DEFAULT_API_VERSION,
  DEFAULT_BASE_URL,
  DEFAULT_TIMEOUT_MS,
  noopLogger,
  type AuthProvider,
  type ClientOptions,
  type Logger,
  type RequestOptions,
  type ResolvedClientConfig,
} from "./options.js";

export type { ClientOptions, RequestOptions, Logger, AuthProvider };

/**
 * MoovClient is the low-level HTTP engine shared by every resource module.
 * Most consumers should construct a {@link Moov} facade instead of using
 * this directly — see `moov-client`'s root export.
 */
export class MoovClient {
  private readonly cfg: ResolvedClientConfig;

  private constructor(auth: AuthProvider, options: ClientOptions) {
    this.cfg = {
      baseURL: options.baseURL ?? DEFAULT_BASE_URL,
      apiVersion: options.apiVersion ?? DEFAULT_API_VERSION,
      auth,
      fetchImpl: options.fetch ?? globalThis.fetch.bind(globalThis),
      retry: {
        maxAttempts: (options.maxRetries ?? 3) + 1,
        baseDelayMs: options.retryBaseDelayMs ?? defaultRetryConfig().baseDelayMs,
        maxDelayMs: options.retryMaxDelayMs ?? defaultRetryConfig().maxDelayMs,
        onRetry: options.onRetry,
      },
      timeoutMs: options.timeoutMs ?? DEFAULT_TIMEOUT_MS,
      logger: options.logger ?? noopLogger,
    };
  }

  /** Creates a client authenticated with a public/private key pair (server-side integrations). */
  static withBasicAuth(
    publicKey: string,
    privateKey: string,
    options: ClientOptions = {},
  ): MoovClient {
    return new MoovClient(new BasicAuth(publicKey, privateKey), options);
  }

  /** Creates a client authenticated with a short-lived bearer access token (client-side / Moov.js). */
  static withToken(token: string, options: ClientOptions = {}): MoovClient {
    return new MoovClient(new BearerAuth(token), options);
  }

  /**
   * Sends a JSON request and decodes the JSON response body as T.
   * Endpoints with no body (204 No Content) resolve to `undefined`.
   */
  async request<T>(
    method: string,
    path: string,
    body: unknown | undefined,
    idempotent: boolean,
    ropts: RequestOptions = {},
  ): Promise<T> {
    const apiVersion = ropts.apiVersion ?? this.cfg.apiVersion;
    const retry = { ...this.cfg.retry };
    if (ropts.maxRetries !== undefined) retry.maxAttempts = ropts.maxRetries + 1;

    // Generate the idempotency key ONCE, outside the retry loop, so every
    // attempt for this logical call reuses the same key.
    const idempotencyKey = ropts.idempotencyKey ?? (idempotent ? newUUID() : undefined);

    const start = Date.now();

    return withRetry(
      async () => {
        const { signal, cleanup } = this.timeoutSignal(ropts.signal);
        try {
          const init: RequestInit = {
            method,
            headers: this.buildHeaders(
              apiVersion,
              idempotencyKey,
              ropts.waitFor,
              ropts.headers,
              true,
            ),
            signal,
          };
          if (body !== undefined) {
            init.body = JSON.stringify(body);
          }

          this.cfg.logger.debug("moov request", { method, path });

          let response: Response;
          try {
            response = await this.cfg.fetchImpl(this.cfg.baseURL + path, init);
          } catch (err) {
            throw new MoovNetworkError(err);
          }

          this.cfg.logger.debug("moov response", {
            method,
            path,
            status: response.status,
            ms: Date.now() - start,
          });

          if (!response.ok) {
            throw await apiErrorFromResponse(response);
          }
          if (response.status === 204) {
            return undefined as T;
          }
          const text = await response.text();
          if (!text) return undefined as T;
          try {
            return JSON.parse(text) as T;
          } catch (err) {
            throw new MoovDecodeError(err);
          }
        } finally {
          cleanup();
        }
      },
      retry,
      ropts.signal,
    );
  }

  /** Sends a GET request and returns the raw response body bytes (images, QR codes, evidence files). */
  async requestRaw(path: string, ropts: RequestOptions = {}): Promise<Uint8Array> {
    const apiVersion = ropts.apiVersion ?? this.cfg.apiVersion;
    const retry = { ...this.cfg.retry };
    if (ropts.maxRetries !== undefined) retry.maxAttempts = ropts.maxRetries + 1;

    return withRetry(
      async () => {
        const { signal, cleanup } = this.timeoutSignal(ropts.signal);
        try {
          const headers = this.buildHeaders(apiVersion, undefined, undefined, ropts.headers, false);
          headers.set("Accept", "*/*");

          let response: Response;
          try {
            response = await this.cfg.fetchImpl(this.cfg.baseURL + path, {
              method: "GET",
              headers,
              signal,
            });
          } catch (err) {
            throw new MoovNetworkError(err);
          }

          if (!response.ok) {
            throw await apiErrorFromResponse(response);
          }
          const buf = await response.arrayBuffer();
          return new Uint8Array(buf);
        } finally {
          cleanup();
        }
      },
      retry,
      ropts.signal,
    );
  }

  /** Sends a multipart/form-data POST with a single "file" field and decodes the JSON response as T. */
  async uploadFile<T>(
    path: string,
    data: Uint8Array | Blob,
    filename: string,
    contentType: string,
    ropts: RequestOptions = {},
  ): Promise<T> {
    const apiVersion = ropts.apiVersion ?? this.cfg.apiVersion;
    const { signal, cleanup } = this.timeoutSignal(ropts.signal);
    try {
      const blob =
        data instanceof Blob ? data : new Blob([new Uint8Array(data)], { type: contentType });
      const form = new FormData();
      form.set("file", blob, filename);

      const headers = new Headers();
      headers.set("Accept", "application/json");
      headers.set("X-Moov-Version", apiVersion);
      headers.set("Authorization", this.cfg.auth.header());
      if (ropts.headers) {
        for (const [k, v] of Object.entries(ropts.headers)) headers.set(k, v);
      }
      // NOTE: Content-Type (with multipart boundary) is set automatically by
      // fetch when the body is a FormData instance — do not set it manually.

      let response: Response;
      try {
        response = await this.cfg.fetchImpl(this.cfg.baseURL + path, {
          method: "POST",
          headers,
          body: form,
          signal,
        });
      } catch (err) {
        throw new MoovNetworkError(err);
      }

      if (!response.ok) {
        throw await apiErrorFromResponse(response);
      }
      if (response.status === 204) return undefined as T;
      const text = await response.text();
      if (!text) return undefined as T;
      try {
        return JSON.parse(text) as T;
      } catch (err) {
        throw new MoovDecodeError(err);
      }
    } finally {
      cleanup();
    }
  }

  private buildHeaders(
    apiVersion: string,
    idempotencyKey: string | undefined,
    waitFor: string | undefined,
    extra: Record<string, string> | undefined,
    json: boolean,
  ): Headers {
    const headers = new Headers();
    headers.set("Accept", "application/json");
    if (json) headers.set("Content-Type", "application/json");
    headers.set("X-Moov-Version", apiVersion);
    headers.set("Authorization", this.cfg.auth.header());
    if (idempotencyKey) headers.set("X-Idempotency-Key", idempotencyKey);
    if (waitFor) headers.set("X-Wait-For", waitFor);
    if (extra) {
      for (const [k, v] of Object.entries(extra)) headers.set(k, v);
    }
    return headers;
  }

  /** Combines a caller-provided AbortSignal with an internal per-request timeout. */
  private timeoutSignal(external?: AbortSignal): {
    signal: AbortSignal | undefined;
    cleanup: () => void;
  } {
    if (this.cfg.timeoutMs <= 0) {
      return { signal: external, cleanup: () => {} };
    }
    const controller = new AbortController();
    const timer = setTimeout(
      () => controller.abort(new Error(`moov: request timed out after ${this.cfg.timeoutMs}ms`)),
      this.cfg.timeoutMs,
    );
    const onExternalAbort = () => controller.abort(external?.reason);
    external?.addEventListener("abort", onExternalAbort, { once: true });

    return {
      signal: controller.signal,
      cleanup: () => {
        clearTimeout(timer);
        external?.removeEventListener("abort", onExternalAbort);
      },
    };
  }
}
