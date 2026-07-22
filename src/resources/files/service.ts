/**
 * Service for the Moov files API.
 * Auto-generated to mirror moov-go's `files` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { File } from "./types.js";

export class FilesService {
  constructor(private readonly client: MoovClient) {}

  async upload(
    accountID: string,
    data: Uint8Array | Blob,
    filename: string,
    contentType: string,
    options: RequestOptions = {},
  ): Promise<File> {
    return this.client.uploadFile<File>(
      `/accounts/${accountID}/files`,
      data,
      filename,
      contentType,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<File[]> {
    return this.client.request<File[]>(
      "GET",
      `/accounts/${accountID}/files`,
      undefined,
      false,
      options,
    );
  }

  async get(accountID: string, fileID: string, options: RequestOptions = {}): Promise<File> {
    return this.client.request<File>(
      "GET",
      `/accounts/${accountID}/files/${fileID}`,
      undefined,
      false,
      options,
    );
  }
}
