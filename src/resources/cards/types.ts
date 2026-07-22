/**
 * Types for the Moov cards API.
 * Auto-generated to mirror moov-go's `cards` package.
 */

import type { Address, Expiration } from "../../types.js";

export type { Expiration };

export interface Card {
  cardID: string;
  fingerprint?: string;
  brand: string;
  cardType: string;
  lastFourCardNumber: string;
  bin?: string;
  expiration: Expiration;
  holderName?: string;
  billingAddress?: Address;
  status: string;
  createdOn: string;
  updatedOn: string;
}

export interface LinkRequest {
  cardNumber?: string;
  cardCvv?: string;
  expiration?: Expiration;
  holderName?: string;
  billingAddress?: Address;
  cardOnFile?: string;
}

export interface UpdateRequest {
  billingAddress?: Address;
}
