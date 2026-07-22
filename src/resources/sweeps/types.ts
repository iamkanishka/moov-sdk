/**
 * Types for the Moov sweeps API.
 * Auto-generated to mirror moov-go's `sweeps` package.
 */

import type { Amount } from "../../types.js";

export interface SweepConfig {
  sweepConfigID: string;
  accountID: string;
  walletID: string;
  pushPaymentMethodID?: string;
  pullPaymentMethodID?: string;
  statementDescriptor?: string;
  minimumBalance?: Amount;
  status: string;
  createdOn: string;
  updatedOn: string;
}

export interface CreateConfigRequest {
  walletID: string;
  pushPaymentMethodID?: string;
  pullPaymentMethodID?: string;
  statementDescriptor?: string;
  minimumBalance?: Amount;
  status?: string;
}

export interface UpdateConfigRequest {
  pushPaymentMethodID?: string;
  pullPaymentMethodID?: string;
  statementDescriptor?: string;
  minimumBalance?: Amount;
  status?: string;
}

export interface Sweep {
  sweepID: string;
  walletID: string;
  sweepConfigID: string;
  transferID?: string;
  status: string;
  amount: Amount;
  createdOn: string;
  updatedOn: string;
}
