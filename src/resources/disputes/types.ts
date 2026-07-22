/**
 * Types for the Moov disputes API.
 * Auto-generated to mirror moov-go's `disputes` package.
 */

import type { Amount } from "../../types.js";

export interface Dispute {
  disputeID: string;
  accountID: string;
  transferID: string;
  amount: Amount;
  networkReasonCode?: string;
  networkReasonDescription?: string;
  phase: string;
  status: string;
  respondBy?: string;
  createdOn: string;
  updatedOn: string;
}

export interface Evidence {
  evidenceID: string;
  disputeID: string;
  evidenceType: string;
  filename?: string;
  mimeType?: string;
  createdOn: string;
}

export interface UploadEvidenceTextRequest {
  text: string;
  evidenceType?: string;
}

export interface UpdateEvidenceRequest {
  evidenceType?: string;
}

export interface ListParams {
  status?: string;
  phase?: string;
  count?: number;
  skip?: number;
}
