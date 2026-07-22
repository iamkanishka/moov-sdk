/**
 * Types for the Moov receipts API.
 * Auto-generated to mirror moov-go's `receipts` package.
 */

export interface Receipt {
  receiptID: string;
  transferID: string;
  accountID: string;
  email?: string;
  status: string;
  createdOn: string;
}

export interface CreateRequest {
  transferIDs: string[];
  receiptTypes?: string[];
}
