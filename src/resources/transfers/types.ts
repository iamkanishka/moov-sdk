/**
 * Types for the Moov transfers API.
 * Auto-generated to mirror moov-go's `transfers` package.
 */

import type {
  Amount,
  FacilitatorFee,
  LineItem,
  PaymentMethodType,
  TransferDestination,
  TransferSource,
} from "../../types.js";

export interface Transfer {
  transferID: string;
  createdOn: string;
  completedOn?: string;
  status: string;
  failureReason?: string;
  amount: Amount;
  description?: string;
  metadata?: Record<string, string>;
  foreignID?: string;
  source: TransferSource;
  destination: TransferDestination;
  facilitatorFee?: FacilitatorFee;
  feeID?: string;
  groupID?: string;
}

export interface AmountDetails {
  tip?: number;
}

export interface CreateRequest {
  source: TransferSource;
  destination: TransferDestination;
  amount: Amount;
  description?: string;
  metadata?: Record<string, string>;
  foreignID?: string;
  facilitatorFee?: FacilitatorFee;
  amountDetails?: AmountDetails;
  salesTaxAmount?: Amount;
  lineItems?: LineItem[];
  payoutType?: string;
}

export interface UpdateRequest {
  metadata?: Record<string, string>;
  description?: string;
}

export interface ListParams {
  status?: string;
  startDateTime?: string;
  endDateTime?: string;
  foreignID?: string;
  groupID?: string;
  count?: number;
  skip?: number;
}

export interface Cancellation {
  cancellationID: string;
  status: string;
  createdOn: string;
}

export interface Config {
  accountID: string;
  facilitatorFee?: FacilitatorFee;
}

export interface PaymentMethodOption {
  paymentMethodID: string;
  paymentMethodType: PaymentMethodType;
  fee?: Amount;
  availableOn?: string;
}

export interface Options {
  sourcePaymentMethods: PaymentMethodOption[];
  destinationPaymentMethods: PaymentMethodOption[];
}
