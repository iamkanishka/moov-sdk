/**
 * Service for the Moov support API.
 * Auto-generated to mirror moov-go's `support` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateTicketRequest, Message, Ticket, UpdateTicketRequest } from "./types.js";

export class SupportService {
  constructor(private readonly client: MoovClient) {}

  async create(
    accountID: string,
    req: CreateTicketRequest,
    options: RequestOptions = {},
  ): Promise<Ticket> {
    return this.client.request<Ticket>(
      "POST",
      `/accounts/${accountID}/tickets`,
      req,
      false,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<Ticket[]> {
    return this.client.request<Ticket[]>(
      "GET",
      `/accounts/${accountID}/tickets`,
      undefined,
      false,
      options,
    );
  }

  async get(accountID: string, ticketID: string, options: RequestOptions = {}): Promise<Ticket> {
    return this.client.request<Ticket>(
      "GET",
      `/accounts/${accountID}/tickets/${ticketID}`,
      undefined,
      false,
      options,
    );
  }

  async listMessages(
    accountID: string,
    ticketID: string,
    options: RequestOptions = {},
  ): Promise<Message[]> {
    return this.client.request<Message[]>(
      "GET",
      `/accounts/${accountID}/tickets/${ticketID}/messages`,
      undefined,
      false,
      options,
    );
  }

  async update(
    accountID: string,
    ticketID: string,
    req: UpdateTicketRequest,
    options: RequestOptions = {},
  ): Promise<Ticket> {
    return this.client.request<Ticket>(
      "PATCH",
      `/accounts/${accountID}/tickets/${ticketID}`,
      req,
      false,
      options,
    );
  }
}
