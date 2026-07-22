/**
 * Service for the Moov branding API.
 * Auto-generated to mirror moov-go's `branding` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { Branding } from "./types.js";

export class BrandingService {
  constructor(private readonly client: MoovClient) {}

  async create(accountID: string, req: Branding, options: RequestOptions = {}): Promise<Branding> {
    return this.client.request<Branding>(
      "POST",
      `/accounts/${accountID}/branding`,
      req,
      false,
      options,
    );
  }

  async get(accountID: string, options: RequestOptions = {}): Promise<Branding> {
    return this.client.request<Branding>(
      "GET",
      `/accounts/${accountID}/branding`,
      undefined,
      false,
      options,
    );
  }

  async update(accountID: string, req: Branding, options: RequestOptions = {}): Promise<Branding> {
    return this.client.request<Branding>(
      "PATCH",
      `/accounts/${accountID}/branding`,
      req,
      false,
      options,
    );
  }

  async createOrReplace(
    accountID: string,
    req: Branding,
    options: RequestOptions = {},
  ): Promise<Branding> {
    return this.client.request<Branding>(
      "PUT",
      `/accounts/${accountID}/branding`,
      req,
      false,
      options,
    );
  }
}
