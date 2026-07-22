/**
 * Service for the Moov images API.
 * Auto-generated to mirror moov-go's `images` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { ImageMetadata, UpdateMetadataRequest } from "./types.js";

export class ImagesService {
  constructor(private readonly client: MoovClient) {}

  async upload(
    accountID: string,
    data: Uint8Array | Blob,
    filename: string,
    contentType: string,
    options: RequestOptions = {},
  ): Promise<ImageMetadata> {
    return this.client.uploadFile<ImageMetadata>(
      `/accounts/${accountID}/images`,
      data,
      filename,
      contentType,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<ImageMetadata[]> {
    return this.client.request<ImageMetadata[]>(
      "GET",
      `/accounts/${accountID}/images`,
      undefined,
      false,
      options,
    );
  }

  async get(
    accountID: string,
    imageID: string,
    options: RequestOptions = {},
  ): Promise<ImageMetadata> {
    return this.client.request<ImageMetadata>(
      "GET",
      `/accounts/${accountID}/images/${imageID}`,
      undefined,
      false,
      options,
    );
  }

  async replace(
    accountID: string,
    imageID: string,
    data: Uint8Array | Blob,
    filename: string,
    contentType: string,
    options: RequestOptions = {},
  ): Promise<ImageMetadata> {
    return this.client.uploadFile<ImageMetadata>(
      `/accounts/${accountID}/images/${imageID}`,
      data,
      filename,
      contentType,
      options,
    );
  }

  async updateMetadata(
    accountID: string,
    imageID: string,
    req: UpdateMetadataRequest,
    options: RequestOptions = {},
  ): Promise<ImageMetadata> {
    return this.client.request<ImageMetadata>(
      "PUT",
      `/accounts/${accountID}/images/${imageID}/metadata`,
      req,
      false,
      options,
    );
  }

  async delete(accountID: string, imageID: string, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/images/${imageID}`,
      undefined,
      false,
      options,
    );
  }
}
