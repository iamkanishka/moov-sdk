/**
 * Service for the Moov issuing API.
 * Auto-generated to mirror moov-go's `issuing` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type {
  Authorization,
  AuthorizationEvent,
  CardTransaction,
  CreateIssuedCardRequest,
  IssuedCard,
  IssuedCardDetails,
  UpdateIssuedCardRequest,
} from "./types.js";

export class IssuingService {
  constructor(private readonly client: MoovClient) {}

  async createIssuedCard(
    accountID: string,
    req: CreateIssuedCardRequest,
    options: RequestOptions = {},
  ): Promise<IssuedCard> {
    return this.client.request<IssuedCard>(
      "POST",
      `/issuing/${accountID}/issued-cards`,
      req,
      false,
      options,
    );
  }

  async listIssuedCards(accountID: string, options: RequestOptions = {}): Promise<IssuedCard[]> {
    return this.client.request<IssuedCard[]>(
      "GET",
      `/issuing/${accountID}/issued-cards`,
      undefined,
      false,
      options,
    );
  }

  async getIssuedCard(
    accountID: string,
    issuedCardID: string,
    options: RequestOptions = {},
  ): Promise<IssuedCard> {
    return this.client.request<IssuedCard>(
      "GET",
      `/issuing/${accountID}/issued-cards/${issuedCardID}`,
      undefined,
      false,
      options,
    );
  }

  async updateIssuedCard(
    accountID: string,
    issuedCardID: string,
    req: UpdateIssuedCardRequest,
    options: RequestOptions = {},
  ): Promise<IssuedCard> {
    return this.client.request<IssuedCard>(
      "PATCH",
      `/issuing/${accountID}/issued-cards/${issuedCardID}`,
      req,
      false,
      options,
    );
  }

  async getIssuedCardDetails(
    accountID: string,
    issuedCardID: string,
    options: RequestOptions = {},
  ): Promise<IssuedCardDetails> {
    return this.client.request<IssuedCardDetails>(
      "GET",
      `/issuing/${accountID}/issued-cards/${issuedCardID}/details`,
      undefined,
      false,
      options,
    );
  }

  async listAuthorizations(
    accountID: string,
    options: RequestOptions = {},
  ): Promise<Authorization[]> {
    return this.client.request<Authorization[]>(
      "GET",
      `/issuing/${accountID}/authorizations`,
      undefined,
      false,
      options,
    );
  }

  async getAuthorization(
    accountID: string,
    authorizationID: string,
    options: RequestOptions = {},
  ): Promise<Authorization> {
    return this.client.request<Authorization>(
      "GET",
      `/issuing/${accountID}/authorizations/${authorizationID}`,
      undefined,
      false,
      options,
    );
  }

  async listAuthorizationEvents(
    accountID: string,
    authorizationID: string,
    options: RequestOptions = {},
  ): Promise<AuthorizationEvent[]> {
    return this.client.request<AuthorizationEvent[]>(
      "GET",
      `/issuing/${accountID}/authorizations/${authorizationID}/events`,
      undefined,
      false,
      options,
    );
  }

  async listCardTransactions(
    accountID: string,
    options: RequestOptions = {},
  ): Promise<CardTransaction[]> {
    return this.client.request<CardTransaction[]>(
      "GET",
      `/issuing/${accountID}/card-transactions`,
      undefined,
      false,
      options,
    );
  }

  async getCardTransaction(
    accountID: string,
    cardTransactionID: string,
    options: RequestOptions = {},
  ): Promise<CardTransaction> {
    return this.client.request<CardTransaction>(
      "GET",
      `/issuing/${accountID}/card-transactions/${cardTransactionID}`,
      undefined,
      false,
      options,
    );
  }
}
