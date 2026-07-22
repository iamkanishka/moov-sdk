/**
 * Types for the Moov issuing API.
 * Auto-generated to mirror moov-go's `issuing` package.
 */

import type { Amount, Expiration } from "../../types.js";

export interface SpendingLimit {
  amount: Amount;
  interval: string;
}

export interface Controls {
  spendingLimits?: SpendingLimit[];
}

export interface IssuedCard {
  issuedCardID: string;
  brand: string;
  cardType: string;
  lastFourCardNumber: string;
  expiration: Expiration;
  holderName?: string;
  walletID: string;
  status: string;
  controls?: Controls;
  createdOn: string;
  updatedOn: string;
}

export interface CreateIssuedCardRequest {
  walletID: string;
  holderName?: string;
  cardType?: string;
  controls?: Controls;
}

export interface UpdateIssuedCardRequest {
  status?: string;
  controls?: Controls;
}

export interface IssuedCardDetails {
  cardNumber: string;
  cardCvv: string;
  expiration: Expiration;
}

export interface Authorization {
  authorizationID: string;
  accountID: string;
  issuedCardID: string;
  amount: Amount;
  status: string;
  merchantName?: string;
  merchantCity?: string;
  createdOn: string;
  updatedOn: string;
}

export interface AuthorizationEvent {
  authorizationEventID: string;
  authorizationID: string;
  eventType: string;
  amount: Amount;
  createdOn: string;
}

export interface CardTransaction {
  cardTransactionID: string;
  accountID: string;
  issuedCardID: string;
  amount: Amount;
  status: string;
  merchantName?: string;
  createdOn: string;
}
