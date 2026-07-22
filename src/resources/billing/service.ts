/**
 * Service for the Moov billing API.
 * Auto-generated to mirror moov-go's `billing` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type {
  CreateFeePlanAgreementRequest,
  Fee,
  FeePlan,
  FeePlanAgreement,
  FetchFeesRequest,
  Statement,
} from "./types.js";

export class BillingService {
  constructor(private readonly client: MoovClient) {}

  async createFeePlanAgreement(
    accountID: string,
    req: CreateFeePlanAgreementRequest,
    options: RequestOptions = {},
  ): Promise<FeePlanAgreement> {
    return this.client.request<FeePlanAgreement>(
      "POST",
      `/accounts/${accountID}/fee-plan-agreements`,
      req,
      false,
      options,
    );
  }

  async listFeePlanAgreements(
    accountID: string,
    options: RequestOptions = {},
  ): Promise<FeePlanAgreement[]> {
    return this.client.request<FeePlanAgreement[]>(
      "GET",
      `/accounts/${accountID}/fee-plan-agreements`,
      undefined,
      false,
      options,
    );
  }

  async listFeePlans(accountID: string, options: RequestOptions = {}): Promise<FeePlan[]> {
    return this.client.request<FeePlan[]>(
      "GET",
      `/accounts/${accountID}/fee-plans`,
      undefined,
      false,
      options,
    );
  }

  async getStatement(
    accountID: string,
    statementID: string,
    options: RequestOptions = {},
  ): Promise<Statement> {
    return this.client.request<Statement>(
      "GET",
      `/accounts/${accountID}/statements/${statementID}`,
      undefined,
      false,
      options,
    );
  }

  async listStatements(accountID: string, options: RequestOptions = {}): Promise<Statement[]> {
    return this.client.request<Statement[]>(
      "GET",
      `/accounts/${accountID}/statements`,
      undefined,
      false,
      options,
    );
  }

  async fetchFees(
    accountID: string,
    req: FetchFeesRequest,
    options: RequestOptions = {},
  ): Promise<Fee[]> {
    return this.client.request<Fee[]>(
      "POST",
      `/accounts/${accountID}/fees/.fetch`,
      req,
      false,
      options,
    );
  }

  async listFees(accountID: string, options: RequestOptions = {}): Promise<Fee[]> {
    return this.client.request<Fee[]>(
      "GET",
      `/accounts/${accountID}/fees`,
      undefined,
      false,
      options,
    );
  }
}
