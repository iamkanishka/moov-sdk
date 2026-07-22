/**
 * Types for the Moov billing API.
 * Auto-generated to mirror moov-go's `billing` package.
 */

import type { Amount, TransferDestination, TransferSource } from "../../types.js";

export interface FeePlanAgreement {
  agreementID: string;
  accountID: string;
  feePlanID: string;
  status: string;
  acceptedOn: string;
}

export interface CreateFeePlanAgreementRequest {
  feePlanID: string;
}

export interface FeePlan {
  feePlanID: string;
  displayName: string;
  description?: string;
}

export interface Statement {
  statementID: string;
  accountID: string;
  status: string;
  startDate: string;
  endDate: string;
  totalFees: Amount;
  createdOn: string;
}

export interface Fee {
  feeID: string;
  accountID: string;
  transferID?: string;
  amount: Amount;
  feeType: string;
  description?: string;
  createdOn: string;
}

export interface FetchFeesRequest {
  source?: TransferSource;
  destination?: TransferDestination;
  amount?: Amount;
}
