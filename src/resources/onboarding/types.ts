/**
 * Types for the Moov onboarding API.
 * Auto-generated to mirror moov-go's `onboarding` package.
 */

export interface Invite {
  code: string;
  url?: string;
  accountType?: string;
  expiresOn?: string;
  createdOn: string;
}

export interface CreateInviteRequest {
  accountType?: string;
  capabilities?: string[];
  redirectURI?: string;
}
