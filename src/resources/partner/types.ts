/**
 * Types for the Moov partner API.
 * Auto-generated to mirror moov-go's `partner` package.
 */

import type { Amount } from "../../types.js";

export interface Residual {
  residualID: string;
  accountID: string;
  amount: Amount;
  startDate: string;
  endDate: string;
  status: string;
  createdOn: string;
}

export interface ResidualFee {
  feeID: string;
  residualID: string;
  amount: Amount;
  feeType: string;
  createdOn: string;
}

export interface FeeRevenue {
  feeRevenueID: string;
  accountID: string;
  amount: Amount;
  feeType: string;
  createdOn: string;
}

export interface PricingAgreement {
  agreementID: string;
  accountID: string;
  planID: string;
  status: string;
  acceptedOn: string;
}
