/**
 * Service for the Moov googlepay API.
 * Auto-generated to mirror moov-go's `googlepay` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateTokenRequest } from "./types.js";
import type { PaymentMethod } from "../paymentmethods/types.js";

export class GooglePayService {
  constructor(private readonly client: MoovClient) {}

  async createToken(
    accountID: string,
    req: CreateTokenRequest,
    options: RequestOptions = {},
  ): Promise<PaymentMethod[]> {
    return this.client.request<PaymentMethod[]>(
      "POST",
      `/accounts/${accountID}/google-pay/tokens`,
      req,
      false,
      options,
    );
  }
}
