/**
 * Service for the Moov resolution API.
 * Auto-generated to mirror moov-go's `resolution` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { Link } from "./types.js";

export class ResolutionService {
  constructor(private readonly client: MoovClient) {}

  async create(accountID: string, options: RequestOptions = {}): Promise<Link> {
    return this.client.request<Link>(
      "POST",
      `/accounts/${accountID}/resolution-links`,
      undefined,
      false,
      options,
    );
  }

  async get(accountID: string, code: string, options: RequestOptions = {}): Promise<Link> {
    return this.client.request<Link>(
      "GET",
      `/accounts/${accountID}/resolution-links/${code}`,
      undefined,
      false,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<Link[]> {
    return this.client.request<Link[]>(
      "GET",
      `/accounts/${accountID}/resolution-links`,
      undefined,
      false,
      options,
    );
  }

  async delete(accountID: string, code: string, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/resolution-links/${code}`,
      undefined,
      false,
      options,
    );
  }
}
