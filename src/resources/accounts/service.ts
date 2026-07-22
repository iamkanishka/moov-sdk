/**
 * Service for the Moov accounts API.
 * Auto-generated to mirror moov-go's `accounts` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import { encodeQuery } from "../../core/query.js";
import type {
  Account,
  Connection,
  CreateRequest,
  ListParams,
  TOSToken,
  UpdateRequest,
} from "./types.js";

export class AccountsService {
  constructor(private readonly client: MoovClient) {}

  async create(req: CreateRequest, options: RequestOptions = {}): Promise<Account> {
    return this.client.request<Account>("POST", `/accounts`, req, false, options);
  }

  async list(params?: ListParams, options: RequestOptions = {}): Promise<Account[]> {
    return this.client.request<Account[]>(
      "GET",
      `/accounts` +
        encodeQuery(params as unknown as Record<string, string | number | boolean | undefined>),
      undefined,
      false,
      options,
    );
  }

  async get(accountID: string, options: RequestOptions = {}): Promise<Account> {
    return this.client.request<Account>("GET", `/accounts/${accountID}`, undefined, false, options);
  }

  async update(
    accountID: string,
    req: UpdateRequest,
    options: RequestOptions = {},
  ): Promise<Account> {
    return this.client.request<Account>("PATCH", `/accounts/${accountID}`, req, false, options);
  }

  async delete(accountID: string, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>("DELETE", `/accounts/${accountID}`, undefined, false, options);
  }

  async createConnection(
    accountID: string,
    req: Connection,
    options: RequestOptions = {},
  ): Promise<Connection> {
    return this.client.request<Connection>(
      "POST",
      `/accounts/${accountID}/connections`,
      req,
      false,
      options,
    );
  }

  async listConnectedAccounts(accountID: string, options: RequestOptions = {}): Promise<Account[]> {
    return this.client.request<Account[]>(
      "GET",
      `/accounts/${accountID}/connected-accounts`,
      undefined,
      false,
      options,
    );
  }

  async getTOSToken(options: RequestOptions = {}): Promise<TOSToken> {
    return this.client.request<TOSToken>("GET", `/tos-token`, undefined, false, options);
  }
}
