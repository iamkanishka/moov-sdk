/**
 * Types for the Moov representatives API.
 * Auto-generated to mirror moov-go's `representatives` package.
 */

import type { Address, GovernmentID, IndividualName, Phone } from "../../types.js";

export type UpdateRequest = CreateRequest;

export interface Responsibilities {
  isController: boolean;
  isOwner: boolean;
  ownershipPercentage?: number;
  jobTitle?: string;
}

export interface Representative {
  representativeID: string;
  name: IndividualName;
  phone?: Phone;
  email?: string;
  address?: Address;
  birthDate?: string;
  governmentID?: GovernmentID;
  responsibilities: Responsibilities;
  createdOn: string;
  updatedOn: string;
  disabledOn?: string;
}

export interface CreateRequest {
  name: IndividualName;
  phone?: Phone;
  email?: string;
  address?: Address;
  birthDate?: string;
  governmentID?: GovernmentID;
  responsibilities: Responsibilities;
}
