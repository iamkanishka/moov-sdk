/**
 * Service for the Moov e2ee API.
 * Auto-generated to mirror moov-go's `e2ee` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { DebugTokenRequest, DebugTokenResponse, Key } from "./types.js";

export class E2eeService {
  constructor(private readonly client: MoovClient) {}

  async createKey(options: RequestOptions = {}): Promise<Key> {
    return this.client.request<Key>("POST", `/end-to-end-keys`, undefined, false, options);
  }

  async debugToken(
    req: DebugTokenRequest,
    options: RequestOptions = {},
  ): Promise<DebugTokenResponse> {
    return this.client.request<DebugTokenResponse>(
      "POST",
      `/debug/end-to-end-token`,
      req,
      false,
      options,
    );
  }
}
