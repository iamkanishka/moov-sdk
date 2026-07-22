/**
 * Types for the Moov auth API.
 * Auto-generated to mirror moov-go's `auth` package.
 */

export interface AccessToken {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token?: string;
  scope?: string;
}

export interface CreateTokenRequest {
  grant_type: string;
  scope?: string;
  refresh_token?: string;
}

export interface RevokeTokenRequest {
  token: string;
}
