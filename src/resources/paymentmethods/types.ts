/**
 * Types for the Moov paymentmethods API.
 * Auto-generated to mirror moov-go's `paymentmethods` package.
 */

import type { PaymentMethodType } from "../../types.js";

export interface PaymentMethod {
  paymentMethodID: string;
  paymentMethodType: PaymentMethodType;
  bankAccount?: BankAccountSummary;
  card?: CardSummary;
  wallet?: WalletSummary;
}

export interface BankAccountSummary {
  bankAccountID: string;
  fingerprint?: string;
  status: string;
  holderName: string;
  routingNumber: string;
  bankAccountType: string;
}

export interface CardSummary {
  cardID: string;
  brand: string;
  lastFourCardNumber: string;
  status: string;
}

export interface WalletSummary {
  walletID: string;
}

export interface ListParams {
  sourceID?: string;
  sourceType?: string;
}
