/**
 * Service for the Moov underwriting API.
 * Auto-generated to mirror moov-go's `underwriting` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { Underwriting, UpsertRequest } from "./types.js";

export class UnderwritingService {
  constructor(private readonly client: MoovClient) {}

  async upsert(
    accountID: string,
    req: UpsertRequest,
    options: RequestOptions = {},
  ): Promise<Underwriting> {
    return this.client.request<Underwriting>(
      "POST",
      `/accounts/${accountID}/underwriting`,
      req,
      false,
      options,
    );
  }

  async get(accountID: string, options: RequestOptions = {}): Promise<Underwriting> {
    return this.client.request<Underwriting>(
      "GET",
      `/accounts/${accountID}/underwriting`,
      undefined,
      false,
      options,
    );
  }

  async update(
    accountID: string,
    req: UpsertRequest,
    options: RequestOptions = {},
  ): Promise<Underwriting> {
    return this.client.request<Underwriting>(
      "PUT",
      `/accounts/${accountID}/underwriting`,
      req,
      false,
      options,
    );
  }
}
