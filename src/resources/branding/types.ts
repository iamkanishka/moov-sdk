/**
 * Types for the Moov branding API.
 * Auto-generated to mirror moov-go's `branding` package.
 */

export interface Colors {
  primary?: string;
  secondary?: string;
  accent?: string;
}

export interface Branding {
  accountID?: string;
  light?: Colors;
  dark?: Colors;
  logoImageID?: string;
}
