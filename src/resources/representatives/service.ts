/**
 * Service for the Moov representatives API.
 * Auto-generated to mirror moov-go's `representatives` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateRequest, Representative, UpdateRequest } from "./types.js";

export class RepresentativesService {
  constructor(private readonly client: MoovClient) {}

  async create(
    accountID: string,
    req: CreateRequest,
    options: RequestOptions = {},
  ): Promise<Representative> {
    return this.client.request<Representative>(
      "POST",
      `/accounts/${accountID}/representatives`,
      req,
      false,
      options,
    );
  }

  async get(
    accountID: string,
    representativeID: string,
    options: RequestOptions = {},
  ): Promise<Representative> {
    return this.client.request<Representative>(
      "GET",
      `/accounts/${accountID}/representatives/${representativeID}`,
      undefined,
      false,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<Representative[]> {
    return this.client.request<Representative[]>(
      "GET",
      `/accounts/${accountID}/representatives`,
      undefined,
      false,
      options,
    );
  }

  async update(
    accountID: string,
    representativeID: string,
    req: UpdateRequest,
    options: RequestOptions = {},
  ): Promise<Representative> {
    return this.client.request<Representative>(
      "PATCH",
      `/accounts/${accountID}/representatives/${representativeID}`,
      req,
      false,
      options,
    );
  }

  async delete(
    accountID: string,
    representativeID: string,
    options: RequestOptions = {},
  ): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/representatives/${representativeID}`,
      undefined,
      false,
      options,
    );
  }
}
