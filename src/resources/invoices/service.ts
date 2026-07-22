/**
 * Service for the Moov invoices API.
 * Auto-generated to mirror moov-go's `invoices` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type {
  CreatePaymentRequest,
  CreateRequest,
  Invoice,
  Payment,
  UpdateRequest,
} from "./types.js";

export class InvoicesService {
  constructor(private readonly client: MoovClient) {}

  async create(
    accountID: string,
    req: CreateRequest,
    options: RequestOptions = {},
  ): Promise<Invoice> {
    return this.client.request<Invoice>(
      "POST",
      `/accounts/${accountID}/invoices`,
      req,
      false,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<Invoice[]> {
    return this.client.request<Invoice[]>(
      "GET",
      `/accounts/${accountID}/invoices`,
      undefined,
      false,
      options,
    );
  }

  async get(accountID: string, invoiceID: string, options: RequestOptions = {}): Promise<Invoice> {
    return this.client.request<Invoice>(
      "GET",
      `/accounts/${accountID}/invoices/${invoiceID}`,
      undefined,
      false,
      options,
    );
  }

  async update(
    accountID: string,
    invoiceID: string,
    req: UpdateRequest,
    options: RequestOptions = {},
  ): Promise<Invoice> {
    return this.client.request<Invoice>(
      "PATCH",
      `/accounts/${accountID}/invoices/${invoiceID}`,
      req,
      false,
      options,
    );
  }

  async createPayment(
    accountID: string,
    invoiceID: string,
    req: CreatePaymentRequest,
    options: RequestOptions = {},
  ): Promise<Payment> {
    return this.client.request<Payment>(
      "POST",
      `/accounts/${accountID}/invoices/${invoiceID}/payments`,
      req,
      false,
      options,
    );
  }

  async listPayments(
    accountID: string,
    invoiceID: string,
    options: RequestOptions = {},
  ): Promise<Payment[]> {
    return this.client.request<Payment[]>(
      "GET",
      `/accounts/${accountID}/invoices/${invoiceID}/payments`,
      undefined,
      false,
      options,
    );
  }

  async delete(accountID: string, invoiceID: string, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/invoices/${invoiceID}`,
      undefined,
      false,
      options,
    );
  }
}
