/**
 * Types for the Moov terminal API.
 * Auto-generated to mirror moov-go's `terminal` package.
 */

export interface Application {
  terminalApplicationID: string;
  platform: string;
  status: string;
  createdOn: string;
  updatedOn: string;
}

export interface CreateApplicationRequest {
  platform: string;
  bundleID?: string;
  packageName?: string;
}

export interface Version {
  versionID: string;
  version: string;
}

export interface CreateVersionRequest {
  version: string;
}

export interface Configuration {
  terminalApplicationID: string;
  accountID: string;
  settings?: Record<string, string>;
}
