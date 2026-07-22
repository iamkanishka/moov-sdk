/**
 * Types for the Moov institutions API.
 * Auto-generated to mirror moov-go's `institutions` package.
 */

export interface ACHLocation {
  city?: string;
  state?: string;
  fraction?: string;
  settlement?: string;
}

export interface Institution {
  name: string;
  routingNumber: string;
  achLocation?: ACHLocation;
}

export interface SearchParams {
  name?: string;
  routingNumber?: string;
  rail?: string;
}
