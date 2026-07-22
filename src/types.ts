/**
 * Primitive value types shared across multiple Moov SDK resource modules
 * (Amount, Address, Phone, etc). Domain-specific types live in each
 * resource's own `types.ts`.
 */

/** A monetary value as an integer in minor units (e.g. cents for USD). */
export interface Amount {
  currency: string;
  value: number;
}

/** A physical postal address. */
export interface Address {
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  stateOrProvince?: string;
  postalCode?: string;
  country?: string;
}

/** A phone number and optional country dialing code. */
export interface Phone {
  number?: string;
  countryCode?: string;
}

/** A person's full name. */
export interface IndividualName {
  firstName?: string;
  middleName?: string;
  lastName?: string;
  suffix?: string;
}

/** A sensitive value (SSN, card number, EIN, ...) returned partially masked by Moov. */
export interface MaskedValue {
  full?: string;
  lastFour?: string;
}

/** A US social security number or ITIN. */
export interface GovernmentID {
  ssn?: MaskedValue;
  itin?: MaskedValue;
}

/** Tax identification numbers for a business. */
export interface TaxID {
  ein?: MaskedValue;
}

/** Standard industry classification codes. */
export interface IndustryCodes {
  naics?: string;
  sic?: string;
  mcc?: string;
}

/** Identifies the rail for a payment method. */
export type PaymentMethodType =
  | "moov-wallet"
  | "ach-debit-fund"
  | "ach-debit-collect"
  | "ach-credit-standard"
  | "ach-credit-same-day"
  | "rtp-credit"
  | "instant-bank-credit"
  | "card-payment"
  | "push-to-card"
  | "pull-from-card"
  | "card-present-payment"
  | "apple-pay"
  | "push-to-apple-pay"
  | "pull-from-apple-pay"
  | "google-pay";

/** ACH-specific overrides for a transfer leg. */
export interface ACHDetails {
  secCode?: string;
  debitHoldPeriod?: string;
  companyEntryDescription?: string;
}

/** Card-specific overrides for a transfer leg. */
export interface CardDetails {
  dynamicDescriptor?: string;
  transactionSource?: string;
}

/** Identifies the payment method to pull funds from. */
export interface TransferSource {
  paymentMethodID?: string;
  transferID?: string;
  paymentToken?: string;
  achDetails?: ACHDetails;
  cardDetails?: CardDetails;
}

/** Identifies the payment method to push funds to. */
export interface TransferDestination {
  paymentMethodID?: string;
  achDetails?: ACHDetails;
  cardDetails?: CardDetails;
}

/** The platform's share of a transfer. */
export interface FacilitatorFee {
  total?: number;
  totalDecimal?: string;
  markup?: number;
  markupDecimal?: string;
}

/** A single product or service on a transfer, invoice, or payment link. */
export interface LineItem {
  description?: string;
  productID?: string;
  optionID?: string;
  quantity?: number;
  unitPrice?: Amount;
  totalPrice?: Amount;
}

/** The repeat schedule for a recurring transfer. */
export interface Recurrence {
  interval?: string;
  startDate?: string;
  endDate?: string;
  runOn?: string;
}

/** A card's expiry month and year. */
export interface Expiration {
  month: string;
  year: string;
}

/** The PKPaymentToken.paymentData from Apple's SDK, passed through unmodified. */
export type ApplePayTokenPayload = Record<string, unknown>;

/** The tokenizationData.token from the Google Pay API, passed through unmodified. */
export type GooglePayTokenPayload = Record<string, unknown>;

/** A parsed Moov webhook event. */
export interface WebhookEventData<T = unknown> {
  eventID: string;
  type: string;
  data: T;
  createdOn: string;
}
