/**
 * Types for the Moov wallets API.
 * Auto-generated to mirror moov-go's `wallets` package.
 */

import type { Amount } from "../../types.js";

export type WalletType = "default" | "general";

export interface Wallet {
  walletID: string;
  accountID?: string;
  availableBalance: Amount;
  description?: string;
  createdOn: string;
  updatedOn: string;
}

export interface CreateRequest {
  walletType: WalletType;
  description?: string;
}

export interface UpdateRequest {
  description?: string;
}

export interface Transaction {
  walletID: string;
  transactionID: string;
  transactionType: string;
  sourceType?: string;
  sourceID?: string;
  status: string;
  memo?: string;
  createdOn: string;
  completedOn?: string;
  availableBalance: Amount;
  amount: Amount;
}

export interface Adjustment {
  adjustmentID: string;
  accountID: string;
  walletID: string;
  amount: Amount;
  description?: string;
  createdOn: string;
}

export interface ListTransactionsParams {
  status?: string;
  transactionType?: string;
  sourceType?: string;
  sourceID?: string;
  count?: number;
  skip?: number;
}
