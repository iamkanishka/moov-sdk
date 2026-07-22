/**
 * Types for the Moov bankaccounts API.
 * Auto-generated to mirror moov-go's `bankaccounts` package.
 */

export type BankAccountType = "checking" | "savings";

export type HolderType = "individual" | "business";

export interface BankAccount {
  bankAccountID: string;
  fingerprint?: string;
  status: string;
  holderName: string;
  holderType: HolderType;
  bankName?: string;
  bankAccountType: BankAccountType;
  routingNumber: string;
  lastFourAccountNumber?: string;
  createdOn: string;
  updatedOn: string;
}

export interface LinkRequest {
  holderName?: string;
  holderType?: HolderType;
  routingNumber?: string;
  accountNumber?: string;
  bankAccountType?: BankAccountType;
  plaidToken?: string;
  mxAuthorizationCode?: string;
}

export interface Verification {
  status: string;
  exception?: string;
}

export interface CompleteVerificationRequest {
  code?: string;
}

export interface CompleteMicroDepositsRequest {
  amounts: [number, number];
}
