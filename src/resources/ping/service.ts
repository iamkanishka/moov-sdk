/**
 * Service for the Moov ping API.
 * Auto-generated to mirror moov-go's `ping` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { Response } from "./types.js";

export class PingService {
  constructor(private readonly client: MoovClient) {}

  async do(options: RequestOptions = {}): Promise<Response> {
    return this.client.request<Response>("GET", `/ping`, undefined, false, options);
  }
}
