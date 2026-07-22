/**
 * Service for the Moov refunds API.
 * Auto-generated to mirror moov-go's `refunds` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateRefundRequest, CreateReversalRequest, Refund, Reversal } from "./types.js";

export class RefundsService {
  constructor(private readonly client: MoovClient) {}

  async createReversal(
    accountID: string,
    transferID: string,
    req: CreateReversalRequest,
    options: RequestOptions = {},
  ): Promise<Reversal> {
    return this.client.request<Reversal>(
      "POST",
      `/accounts/${accountID}/transfers/${transferID}/reversals`,
      req,
      false,
      options,
    );
  }

  async create(
    accountID: string,
    transferID: string,
    req: CreateRefundRequest,
    options: RequestOptions = {},
  ): Promise<Refund> {
    return this.client.request<Refund>(
      "POST",
      `/accounts/${accountID}/transfers/${transferID}/refunds`,
      req,
      false,
      options,
    );
  }

  async list(
    accountID: string,
    transferID: string,
    options: RequestOptions = {},
  ): Promise<Refund[]> {
    return this.client.request<Refund[]>(
      "GET",
      `/accounts/${accountID}/transfers/${transferID}/refunds`,
      undefined,
      false,
      options,
    );
  }

  async get(
    accountID: string,
    transferID: string,
    refundID: string,
    options: RequestOptions = {},
  ): Promise<Refund> {
    return this.client.request<Refund>(
      "GET",
      `/accounts/${accountID}/transfers/${transferID}/refunds/${refundID}`,
      undefined,
      false,
      options,
    );
  }
}
