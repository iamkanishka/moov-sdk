/**
 * Types for the Moov images API.
 * Auto-generated to mirror moov-go's `images` package.
 */

export interface ImageMetadata {
  imageID: string;
  accountID: string;
  filename: string;
  contentType: string;
  url?: string;
  createdOn: string;
  updatedOn: string;
}

export interface UpdateMetadataRequest {
  filename?: string;
}
