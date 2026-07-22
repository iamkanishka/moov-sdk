/**
 * Service for the Moov paymentlinks API.
 * Auto-generated to mirror moov-go's `paymentlinks` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateRequest, PaymentLink, UpdateRequest } from "./types.js";

export class PaymentLinksService {
  constructor(private readonly client: MoovClient) {}

  async create(
    accountID: string,
    req: CreateRequest,
    options: RequestOptions = {},
  ): Promise<PaymentLink> {
    return this.client.request<PaymentLink>(
      "POST",
      `/accounts/${accountID}/payment-links`,
      req,
      false,
      options,
    );
  }

  async get(accountID: string, code: string, options: RequestOptions = {}): Promise<PaymentLink> {
    return this.client.request<PaymentLink>(
      "GET",
      `/accounts/${accountID}/payment-links/${code}`,
      undefined,
      false,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<PaymentLink[]> {
    return this.client.request<PaymentLink[]>(
      "GET",
      `/accounts/${accountID}/payment-links`,
      undefined,
      false,
      options,
    );
  }

  async getQRCode(
    accountID: string,
    code: string,
    options: RequestOptions = {},
  ): Promise<Uint8Array> {
    return this.client.requestRaw(`/accounts/${accountID}/payment-links/${code}/qrcode`, options);
  }

  async update(
    accountID: string,
    code: string,
    req: UpdateRequest,
    options: RequestOptions = {},
  ): Promise<PaymentLink> {
    return this.client.request<PaymentLink>(
      "PATCH",
      `/accounts/${accountID}/payment-links/${code}`,
      req,
      false,
      options,
    );
  }

  async disable(accountID: string, code: string, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/payment-links/${code}`,
      undefined,
      false,
      options,
    );
  }
}
