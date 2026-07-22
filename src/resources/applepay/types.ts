/**
 * Types for the Moov applepay API.
 * Auto-generated to mirror moov-go's `applepay` package.
 */

export interface Domains {
  domainNames: string[];
}

export interface SessionRequest {
  domain: string;
  displayName?: string;
  validationURL?: string;
}

export interface Session {
  merchantSessionIdentifier: string;
  nonce: string;
  merchantIdentifier: string;
  domainName: string;
  displayName: string;
  expiresAt: number;
}

export interface CreateTokenRequest {
  token: Record<string, unknown>;
}
