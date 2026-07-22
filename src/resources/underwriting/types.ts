/**
 * Types for the Moov underwriting API.
 * Auto-generated to mirror moov-go's `underwriting` package.
 */

export interface VolumeByCustomerType {
  businessToBusinessPercentage?: number;
  consumerToBusinessPercentage?: number;
}

export interface VolumeByPaymentType {
  cardPercentage?: number;
  achPercentage?: number;
  otherPercentage?: number;
}

export interface Underwriting {
  accountID: string;
  averageTransactionAmount?: number;
  maxTransactionAmount?: number;
  averageMonthlyTransactionVolume?: number;
  volumeByCustomerType?: VolumeByCustomerType;
  volumeByPaymentType?: VolumeByPaymentType;
  createdOn: string;
  updatedOn: string;
}

export interface UpsertRequest {
  averageTransactionAmount?: number;
  maxTransactionAmount?: number;
  averageMonthlyTransactionVolume?: number;
  volumeByCustomerType?: VolumeByCustomerType;
  volumeByPaymentType?: VolumeByPaymentType;
}
