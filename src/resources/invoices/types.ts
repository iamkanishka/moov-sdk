/**
 * Types for the Moov invoices API.
 * Auto-generated to mirror moov-go's `invoices` package.
 */

import type { Amount, LineItem } from "../../types.js";

export interface Invoice {
  invoiceID: string;
  accountID: string;
  status: string;
  dueDate?: string;
  lineItems?: LineItem[];
  totalAmount: Amount;
  memo?: string;
  metadata?: Record<string, string>;
  createdOn: string;
  updatedOn: string;
}

export interface CreateRequest {
  lineItems?: LineItem[];
  dueDate?: string;
  memo?: string;
  metadata?: Record<string, string>;
}

export interface UpdateRequest {
  lineItems?: LineItem[];
  dueDate?: string;
  memo?: string;
  status?: string;
  metadata?: Record<string, string>;
}

export interface Payment {
  paymentID: string;
  invoiceID: string;
  amount: Amount;
  status: string;
  createdOn: string;
}

export interface CreatePaymentRequest {
  amount: Amount;
  paymentMethodID?: string;
}
