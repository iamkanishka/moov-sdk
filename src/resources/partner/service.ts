/**
 * Service for the Moov partner API.
 * Auto-generated to mirror moov-go's `partner` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { FeeRevenue, PricingAgreement, Residual, ResidualFee } from "./types.js";

export class PartnerService {
  constructor(private readonly client: MoovClient) {}

  async getResidual(
    accountID: string,
    residualID: string,
    options: RequestOptions = {},
  ): Promise<Residual> {
    return this.client.request<Residual>(
      "GET",
      `/accounts/${accountID}/residuals/${residualID}`,
      undefined,
      false,
      options,
    );
  }

  async listResiduals(accountID: string, options: RequestOptions = {}): Promise<Residual[]> {
    return this.client.request<Residual[]>(
      "GET",
      `/accounts/${accountID}/residuals`,
      undefined,
      false,
      options,
    );
  }

  async listResidualFees(
    accountID: string,
    residualID: string,
    options: RequestOptions = {},
  ): Promise<ResidualFee[]> {
    return this.client.request<ResidualFee[]>(
      "GET",
      `/accounts/${accountID}/residuals/${residualID}/fees`,
      undefined,
      false,
      options,
    );
  }

  async listFeeRevenue(accountID: string, options: RequestOptions = {}): Promise<FeeRevenue[]> {
    return this.client.request<FeeRevenue[]>(
      "GET",
      `/accounts/${accountID}/fee-revenue`,
      undefined,
      false,
      options,
    );
  }

  async listPricingAgreements(
    accountID: string,
    options: RequestOptions = {},
  ): Promise<PricingAgreement[]> {
    return this.client.request<PricingAgreement[]>(
      "GET",
      `/accounts/${accountID}/partner-pricing-agreements`,
      undefined,
      false,
      options,
    );
  }
}
