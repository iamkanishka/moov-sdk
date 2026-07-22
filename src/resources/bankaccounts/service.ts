/**
 * Service for the Moov bankaccounts API.
 * Auto-generated to mirror moov-go's `bankaccounts` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type {
  BankAccount,
  CompleteMicroDepositsRequest,
  CompleteVerificationRequest,
  LinkRequest,
  Verification,
} from "./types.js";

export class BankAccountsService {
  constructor(private readonly client: MoovClient) {}

  async link(
    accountID: string,
    req: LinkRequest,
    options: RequestOptions = {},
  ): Promise<BankAccount> {
    return this.client.request<BankAccount>(
      "POST",
      `/accounts/${accountID}/bank-accounts`,
      req,
      false,
      options,
    );
  }

  async get(
    accountID: string,
    bankAccountID: string,
    options: RequestOptions = {},
  ): Promise<BankAccount> {
    return this.client.request<BankAccount>(
      "GET",
      `/accounts/${accountID}/bank-accounts/${bankAccountID}`,
      undefined,
      false,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<BankAccount[]> {
    return this.client.request<BankAccount[]>(
      "GET",
      `/accounts/${accountID}/bank-accounts`,
      undefined,
      false,
      options,
    );
  }

  async delete(
    accountID: string,
    bankAccountID: string,
    options: RequestOptions = {},
  ): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/bank-accounts/${bankAccountID}`,
      undefined,
      false,
      options,
    );
  }

  async initiateVerification(
    accountID: string,
    bankAccountID: string,
    options: RequestOptions = {},
  ): Promise<Verification> {
    return this.client.request<Verification>(
      "POST",
      `/accounts/${accountID}/bank-accounts/${bankAccountID}/verify`,
      undefined,
      false,
      options,
    );
  }

  async completeVerification(
    accountID: string,
    bankAccountID: string,
    req: CompleteVerificationRequest,
    options: RequestOptions = {},
  ): Promise<Verification> {
    return this.client.request<Verification>(
      "PUT",
      `/accounts/${accountID}/bank-accounts/${bankAccountID}/verify`,
      req,
      false,
      options,
    );
  }

  async getVerificationStatus(
    accountID: string,
    bankAccountID: string,
    options: RequestOptions = {},
  ): Promise<Verification> {
    return this.client.request<Verification>(
      "GET",
      `/accounts/${accountID}/bank-accounts/${bankAccountID}/verify`,
      undefined,
      false,
      options,
    );
  }

  async initiateMicroDeposits(
    accountID: string,
    bankAccountID: string,
    options: RequestOptions = {},
  ): Promise<Verification> {
    return this.client.request<Verification>(
      "POST",
      `/accounts/${accountID}/bank-accounts/${bankAccountID}/micro-deposits`,
      undefined,
      false,
      options,
    );
  }

  async completeMicroDeposits(
    accountID: string,
    bankAccountID: string,
    req: CompleteMicroDepositsRequest,
    options: RequestOptions = {},
  ): Promise<Verification> {
    return this.client.request<Verification>(
      "PUT",
      `/accounts/${accountID}/bank-accounts/${bankAccountID}/micro-deposits`,
      req,
      false,
      options,
    );
  }
}
