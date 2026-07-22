/**
 * Types for the Moov e2ee API.
 * Auto-generated to mirror moov-go's `e2ee` package.
 */

export interface Key {
  keyID: string;
  publicKey: string;
  expiresOn: string;
}

export interface DebugTokenRequest {
  token: string;
}

export interface DebugTokenResponse {
  decrypted?: string;
  valid: boolean;
}
