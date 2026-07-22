/**
 * Types for the Moov capabilities API.
 * Auto-generated to mirror moov-go's `capabilities` package.
 */

export type ID =
  | "transfers"
  | "wallet"
  | "send-funds"
  | "collect-funds"
  | "card-issuing"
  | "platform.production-app"
  | "platform.wallet-transfers";

export interface Requirement {
  currentlyDue: string[];
  errors?: RequirementError[];
}

export interface RequirementError {
  field: string;
  message: string;
}

export interface Capability {
  capability: ID;
  accountID: string;
  status: string;
  requirements?: Requirement[];
  disabledOn?: string;
  createdOn: string;
  updatedOn: string;
}

export interface RequestCapabilitiesRequest {
  capabilities: ID[];
}
