/**
 * Service for the Moov paymentmethods API.
 * Auto-generated to mirror moov-go's `paymentmethods` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import { encodeQuery } from "../../core/query.js";
import type { ListParams, PaymentMethod } from "./types.js";

export class PaymentMethodsService {
  constructor(private readonly client: MoovClient) {}

  async list(
    accountID: string,
    params?: ListParams,
    options: RequestOptions = {},
  ): Promise<PaymentMethod[]> {
    return this.client.request<PaymentMethod[]>(
      "GET",
      `/accounts/${accountID}/payment-methods` +
        encodeQuery(params as unknown as Record<string, string | number | boolean | undefined>),
      undefined,
      false,
      options,
    );
  }

  async get(
    accountID: string,
    paymentMethodID: string,
    options: RequestOptions = {},
  ): Promise<PaymentMethod> {
    return this.client.request<PaymentMethod>(
      "GET",
      `/accounts/${accountID}/payment-methods/${paymentMethodID}`,
      undefined,
      false,
      options,
    );
  }
}
