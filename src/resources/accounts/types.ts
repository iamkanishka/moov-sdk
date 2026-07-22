/**
 * Types and interfaces for the Moov accounts API.
 * @see https://docs.moov.io/api/moov-accounts/accounts/
 */

import type {
  Address,
  GovernmentID,
  IndividualName,
  IndustryCodes,
  Phone,
  TaxID,
} from "../../types";

// ============================================================================
// Enums
// ============================================================================

/**
 * Distinguishes individual from business accounts.
 */
export enum AccountType {
  Individual = "individual",
  Business = "business",
  Guest = "guest",
}

/**
 * Classifies the legal structure of a business.
 */
export enum BusinessType {
  SoleProprietorship = "soleProprietorship",
  LLC = "llc",
  Partnership = "partnership",
  PrivateCorporation = "privateCorporation",
  PublicCorporation = "publicCorporation",
  Trust = "trust",
  NonProfit = "nonProfit",
  Government = "government",
}

// ============================================================================
// Account & Profile Types
// ============================================================================

export interface IndividualProfile {
  name?: IndividualName;
  phone?: Phone;
  email?: string;
  address?: Address;
  birthDate?: string;
  governmentID?: GovernmentID;
}

export interface BusinessProfile {
  legalBusinessName?: string;
  doingBusinessAs?: string;
  businessType?: BusinessType;
  address?: Address;
  phone?: Phone;
  email?: string;
  website?: string;
  description?: string;
  taxID?: TaxID;
  industryCodes?: IndustryCodes;
  industry?: string;
  primaryRegulator?: string;
}

export interface Profile {
  individual?: IndividualProfile;
  business?: BusinessProfile;
}

// ============================================================================
// Terms of Service
// ============================================================================

export interface TermsOfService {
  token?: string;
  manual?: ManualTOSAcceptance;
}

export interface ManualTOSAcceptance {
  acceptedDate?: string;
  acceptedIP?: string;
  acceptedUserAgent?: string;
  acceptedDomain?: string;
}

// ============================================================================
// Settings
// ============================================================================

export interface AccountSettings {
  achPayment?: ACHPaymentSettings;
  cardPayment?: CardPaymentSettings;
}

export interface ACHPaymentSettings {
  companyName?: string;
}

export interface CardPaymentSettings {
  statementDescriptor?: string;
}

// ============================================================================
// Support & Verification
// ============================================================================

export interface CustomerSupport {
  phone?: Phone;
  email?: string;
  address?: Address;
  website?: string;
}

export interface Verification {
  status: string;
  verifiedSource?: string;
}

// ============================================================================
// Account
// ============================================================================

export interface Account {
  accountID: string;
  accountType: AccountType;
  displayName?: string;
  profile: Profile;
  metadata?: Record<string, string>;
  termsOfService?: TermsOfService;
  verification: Verification;
  settings?: AccountSettings;
  customerSupport?: CustomerSupport;
  foreignID?: string;
  mode?: string;
  createdOn: Date;
  updatedOn: Date;
  disabledOn?: Date;
}

// ============================================================================
// Request Types
// ============================================================================

export interface CreateRequest {
  accountType: AccountType;
  profile: Profile;
  capabilities?: string[];
  termsOfService?: TermsOfService;
  settings?: AccountSettings;
  customerSupport?: CustomerSupport;
  metadata?: Record<string, string>;
  foreignID?: string;
  mode?: string;
}

export interface UpdateRequest {
  profile?: Profile;
  settings?: AccountSettings;
  customerSupport?: CustomerSupport;
  metadata?: Record<string, string>;
  foreignID?: string;
}

export interface ListParams {
  name?: string;
  email?: string;
  type?: string;
  foreignID?: string;
  includeDisabled?: boolean;
  count?: number;
  skip?: number;
}

// ============================================================================
// Supporting Types
// ============================================================================

export interface TOSToken {
  token: string;
  createdOn: Date;
}

export interface Connection {
  accountID: string;
}
