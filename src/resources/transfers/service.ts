/**
 * Service for the Moov transfers API.
 * Auto-generated to mirror moov-go's `transfers` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import { encodeQuery } from "../../core/query.js";
import type {
  Cancellation,
  Config,
  CreateRequest,
  ListParams,
  Options,
  Transfer,
  UpdateRequest,
} from "./types.js";

export class TransfersService {
  constructor(private readonly client: MoovClient) {}

  async create(
    accountID: string,
    req: CreateRequest,
    options: RequestOptions = {},
  ): Promise<Transfer> {
    return this.client.request<Transfer>(
      "POST",
      `/accounts/${accountID}/transfers`,
      req,
      true,
      options,
    );
  }

  async getOptions(
    accountID: string,
    req: CreateRequest,
    options: RequestOptions = {},
  ): Promise<Options> {
    return this.client.request<Options>(
      "POST",
      `/accounts/${accountID}/transfer-options`,
      req,
      false,
      options,
    );
  }

  async cancel(
    accountID: string,
    transferID: string,
    options: RequestOptions = {},
  ): Promise<Cancellation> {
    return this.client.request<Cancellation>(
      "POST",
      `/accounts/${accountID}/transfers/${transferID}/cancellations`,
      undefined,
      false,
      options,
    );
  }

  async list(
    accountID: string,
    params?: ListParams,
    options: RequestOptions = {},
  ): Promise<Transfer[]> {
    return this.client.request<Transfer[]>(
      "GET",
      `/accounts/${accountID}/transfers` +
        encodeQuery(params as unknown as Record<string, string | number | boolean | undefined>),
      undefined,
      false,
      options,
    );
  }

  async get(
    accountID: string,
    transferID: string,
    options: RequestOptions = {},
  ): Promise<Transfer> {
    return this.client.request<Transfer>(
      "GET",
      `/accounts/${accountID}/transfers/${transferID}`,
      undefined,
      false,
      options,
    );
  }

  async getCancellation(
    accountID: string,
    transferID: string,
    cancellationID: string,
    options: RequestOptions = {},
  ): Promise<Cancellation> {
    return this.client.request<Cancellation>(
      "GET",
      `/accounts/${accountID}/transfers/${transferID}/cancellations/${cancellationID}`,
      undefined,
      false,
      options,
    );
  }

  async getConfig(accountID: string, options: RequestOptions = {}): Promise<Config> {
    return this.client.request<Config>(
      "GET",
      `/accounts/${accountID}/transfer-config`,
      undefined,
      false,
      options,
    );
  }

  async createConfig(
    accountID: string,
    req: Config,
    options: RequestOptions = {},
  ): Promise<Config> {
    return this.client.request<Config>(
      "POST",
      `/accounts/${accountID}/transfer-config`,
      req,
      false,
      options,
    );
  }

  async updateConfig(
    accountID: string,
    req: Config,
    options: RequestOptions = {},
  ): Promise<Config> {
    return this.client.request<Config>(
      "PUT",
      `/accounts/${accountID}/transfer-config`,
      req,
      false,
      options,
    );
  }

  async update(
    accountID: string,
    transferID: string,
    req: UpdateRequest,
    options: RequestOptions = {},
  ): Promise<Transfer> {
    return this.client.request<Transfer>(
      "PATCH",
      `/accounts/${accountID}/transfers/${transferID}`,
      req,
      false,
      options,
    );
  }
}
