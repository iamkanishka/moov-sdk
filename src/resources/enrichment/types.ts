/**
 * Types for the Moov enrichment API.
 * Auto-generated to mirror moov-go's `enrichment` package.
 */

import type { Address } from "../../types.js";

export interface AddressSuggestion {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  stateOrProvince: string;
  postalCode: string;
  country: string;
}

export interface AddressParams {
  search?: string;
}

export interface EnrichedBusiness {
  name?: string;
  website?: string;
  address?: Address;
}

export interface EnrichedProfile {
  business?: EnrichedBusiness;
}

export interface ProfileParams {
  email?: string;
}

export interface Industry {
  name: string;
  code: string;
  sector?: string;
}

export interface ACHInstitutionParams {
  routingNumber?: string;
}
