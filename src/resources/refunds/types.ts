/**
 * Types for the Moov refunds API.
 * Auto-generated to mirror moov-go's `refunds` package.
 */

import type { Amount } from "../../types.js";

export interface Refund {
  refundID: string;
  createdOn: string;
  status: string;
  amount?: Amount;
}

export interface CreateRefundRequest {
  amount?: Amount;
}

export interface Reversal {
  reversalID: string;
  createdOn: string;
  status: string;
  amount?: Amount;
}

export interface CreateReversalRequest {
  amount?: Amount;
}
