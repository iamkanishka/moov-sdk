/**
 * Types for the Moov files API.
 * Auto-generated to mirror moov-go's `files` package.
 */

export interface File {
  fileID: string;
  accountID: string;
  filename: string;
  contentType: string;
  size: number;
  status?: string;
  createdOn: string;
}
