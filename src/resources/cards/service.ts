/**
 * Service for the Moov cards API.
 * Auto-generated to mirror moov-go's `cards` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { Card, LinkRequest, UpdateRequest } from "./types.js";

export class CardsService {
  constructor(private readonly client: MoovClient) {}

  async link(accountID: string, req: LinkRequest, options: RequestOptions = {}): Promise<Card> {
    return this.client.request<Card>("POST", `/accounts/${accountID}/cards`, req, false, options);
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<Card[]> {
    return this.client.request<Card[]>(
      "GET",
      `/accounts/${accountID}/cards`,
      undefined,
      false,
      options,
    );
  }

  async get(accountID: string, cardID: string, options: RequestOptions = {}): Promise<Card> {
    return this.client.request<Card>(
      "GET",
      `/accounts/${accountID}/cards/${cardID}`,
      undefined,
      false,
      options,
    );
  }

  async update(
    accountID: string,
    cardID: string,
    req: UpdateRequest,
    options: RequestOptions = {},
  ): Promise<Card> {
    return this.client.request<Card>(
      "PATCH",
      `/accounts/${accountID}/cards/${cardID}`,
      req,
      false,
      options,
    );
  }

  async disable(accountID: string, cardID: string, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/cards/${cardID}`,
      undefined,
      false,
      options,
    );
  }
}
