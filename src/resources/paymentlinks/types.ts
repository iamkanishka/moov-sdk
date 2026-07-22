/**
 * Types for the Moov paymentlinks API.
 * Auto-generated to mirror moov-go's `paymentlinks` package.
 */

import type { Amount } from "../../types.js";

export interface PaymentLink {
  paymentLinkCode: string;
  accountID: string;
  amount?: Amount;
  description?: string;
  status: string;
  url?: string;
  metadata?: Record<string, string>;
  createdOn: string;
  updatedOn: string;
}

export interface CreateRequest {
  amount?: Amount;
  description?: string;
  metadata?: Record<string, string>;
}

export interface UpdateRequest {
  amount?: Amount;
  description?: string;
  metadata?: Record<string, string>;
}
