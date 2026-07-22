/**
 * Service for the Moov wallets API.
 * Auto-generated to mirror moov-go's `wallets` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import { encodeQuery } from "../../core/query.js";
import type {
  Adjustment,
  CreateRequest,
  ListTransactionsParams,
  Transaction,
  UpdateRequest,
  Wallet,
} from "./types.js";

export class WalletsService {
  constructor(private readonly client: MoovClient) {}

  async create(
    accountID: string,
    req: CreateRequest,
    options: RequestOptions = {},
  ): Promise<Wallet> {
    return this.client.request<Wallet>(
      "POST",
      `/accounts/${accountID}/wallets`,
      req,
      false,
      options,
    );
  }

  async get(accountID: string, walletID: string, options: RequestOptions = {}): Promise<Wallet> {
    return this.client.request<Wallet>(
      "GET",
      `/accounts/${accountID}/wallets/${walletID}`,
      undefined,
      false,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<Wallet[]> {
    return this.client.request<Wallet[]>(
      "GET",
      `/accounts/${accountID}/wallets`,
      undefined,
      false,
      options,
    );
  }

  async update(
    accountID: string,
    walletID: string,
    req: UpdateRequest,
    options: RequestOptions = {},
  ): Promise<Wallet> {
    return this.client.request<Wallet>(
      "PATCH",
      `/accounts/${accountID}/wallets/${walletID}`,
      req,
      false,
      options,
    );
  }

  async getTransaction(
    accountID: string,
    walletID: string,
    transactionID: string,
    options: RequestOptions = {},
  ): Promise<Transaction> {
    return this.client.request<Transaction>(
      "GET",
      `/accounts/${accountID}/wallets/${walletID}/transactions/${transactionID}`,
      undefined,
      false,
      options,
    );
  }

  async listTransactions(
    accountID: string,
    walletID: string,
    params?: ListTransactionsParams,
    options: RequestOptions = {},
  ): Promise<Transaction[]> {
    return this.client.request<Transaction[]>(
      "GET",
      `/accounts/${accountID}/wallets/${walletID}/transactions` +
        encodeQuery(params as unknown as Record<string, string | number | boolean | undefined>),
      undefined,
      false,
      options,
    );
  }

  async getAdjustment(
    accountID: string,
    adjustmentID: string,
    options: RequestOptions = {},
  ): Promise<Adjustment> {
    return this.client.request<Adjustment>(
      "GET",
      `/accounts/${accountID}/adjustments/${adjustmentID}`,
      undefined,
      false,
      options,
    );
  }

  async listAdjustments(accountID: string, options: RequestOptions = {}): Promise<Adjustment[]> {
    return this.client.request<Adjustment[]>(
      "GET",
      `/accounts/${accountID}/adjustments`,
      undefined,
      false,
      options,
    );
  }
}
