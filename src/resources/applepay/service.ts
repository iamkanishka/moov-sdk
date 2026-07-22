/**
 * Service for the Moov applepay API.
 * Auto-generated to mirror moov-go's `applepay` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateTokenRequest, Domains, Session, SessionRequest } from "./types.js";
import type { PaymentMethod } from "../paymentmethods/types.js";

export class ApplePayService {
  constructor(private readonly client: MoovClient) {}

  async registerDomains(
    accountID: string,
    req: Domains,
    options: RequestOptions = {},
  ): Promise<Domains> {
    return this.client.request<Domains>(
      "POST",
      `/accounts/${accountID}/apple-pay/domains`,
      req,
      false,
      options,
    );
  }

  async updateDomains(
    accountID: string,
    req: Domains,
    options: RequestOptions = {},
  ): Promise<Domains> {
    return this.client.request<Domains>(
      "PATCH",
      `/accounts/${accountID}/apple-pay/domains`,
      req,
      false,
      options,
    );
  }

  async getDomains(accountID: string, options: RequestOptions = {}): Promise<Domains> {
    return this.client.request<Domains>(
      "GET",
      `/accounts/${accountID}/apple-pay/domains`,
      undefined,
      false,
      options,
    );
  }

  async createSession(
    accountID: string,
    req: SessionRequest,
    options: RequestOptions = {},
  ): Promise<Session> {
    return this.client.request<Session>(
      "POST",
      `/accounts/${accountID}/apple-pay/sessions`,
      req,
      false,
      options,
    );
  }

  async createToken(
    accountID: string,
    req: CreateTokenRequest,
    options: RequestOptions = {},
  ): Promise<PaymentMethod[]> {
    return this.client.request<PaymentMethod[]>(
      "POST",
      `/accounts/${accountID}/apple-pay/tokens`,
      req,
      false,
      options,
    );
  }
}
