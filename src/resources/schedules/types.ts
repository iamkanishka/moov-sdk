/**
 * Types for the Moov schedules API.
 * Auto-generated to mirror moov-go's `schedules` package.
 */

import type { Amount, Recurrence, TransferDestination, TransferSource } from "../../types.js";

export interface Schedule {
  scheduleID: string;
  accountID: string;
  status: string;
  recurrence: Recurrence;
  source: TransferSource;
  destination: TransferDestination;
  amount: Amount;
  description?: string;
  createdOn: string;
  updatedOn: string;
}

export interface CreateRequest {
  recurrence: Recurrence;
  source: TransferSource;
  destination: TransferDestination;
  amount: Amount;
  description?: string;
}

export interface Occurrence {
  occurrenceID: string;
  scheduleID: string;
  runOn: string;
  status: string;
  transferID?: string;
}
