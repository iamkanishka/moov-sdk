/**
 * Service for the Moov disputes API.
 * Auto-generated to mirror moov-go's `disputes` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import { encodeQuery } from "../../core/query.js";
import type {
  Dispute,
  Evidence,
  ListParams,
  UpdateEvidenceRequest,
  UploadEvidenceTextRequest,
} from "./types.js";

export class DisputesService {
  constructor(private readonly client: MoovClient) {}

  async list(
    accountID: string,
    params?: ListParams,
    options: RequestOptions = {},
  ): Promise<Dispute[]> {
    return this.client.request<Dispute[]>(
      "GET",
      `/accounts/${accountID}/disputes` +
        encodeQuery(params as unknown as Record<string, string | number | boolean | undefined>),
      undefined,
      false,
      options,
    );
  }

  async get(accountID: string, disputeID: string, options: RequestOptions = {}): Promise<Dispute> {
    return this.client.request<Dispute>(
      "GET",
      `/accounts/${accountID}/disputes/${disputeID}`,
      undefined,
      false,
      options,
    );
  }

  async accept(
    accountID: string,
    disputeID: string,
    options: RequestOptions = {},
  ): Promise<Dispute> {
    return this.client.request<Dispute>(
      "POST",
      `/accounts/${accountID}/disputes/${disputeID}/accept`,
      undefined,
      false,
      options,
    );
  }

  async uploadEvidenceFile(
    accountID: string,
    disputeID: string,
    data: Uint8Array | Blob,
    filename: string,
    contentType: string,
    options: RequestOptions = {},
  ): Promise<Evidence> {
    return this.client.uploadFile<Evidence>(
      `/accounts/${accountID}/disputes/${disputeID}/evidence-file`,
      data,
      filename,
      contentType,
      options,
    );
  }

  async uploadEvidenceText(
    accountID: string,
    disputeID: string,
    req: UploadEvidenceTextRequest,
    options: RequestOptions = {},
  ): Promise<Evidence> {
    return this.client.request<Evidence>(
      "POST",
      `/accounts/${accountID}/disputes/${disputeID}/evidence-text`,
      req,
      false,
      options,
    );
  }

  async updateEvidence(
    accountID: string,
    disputeID: string,
    evidenceID: string,
    req: UpdateEvidenceRequest,
    options: RequestOptions = {},
  ): Promise<Evidence> {
    return this.client.request<Evidence>(
      "PATCH",
      `/accounts/${accountID}/disputes/${disputeID}/evidence/${evidenceID}`,
      req,
      false,
      options,
    );
  }

  async deleteEvidence(
    accountID: string,
    disputeID: string,
    evidenceID: string,
    options: RequestOptions = {},
  ): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/disputes/${disputeID}/evidence/${evidenceID}`,
      undefined,
      false,
      options,
    );
  }

  async submitEvidence(
    accountID: string,
    disputeID: string,
    options: RequestOptions = {},
  ): Promise<Dispute> {
    return this.client.request<Dispute>(
      "POST",
      `/accounts/${accountID}/disputes/${disputeID}/evidence/submit`,
      undefined,
      false,
      options,
    );
  }

  async listEvidence(
    accountID: string,
    disputeID: string,
    options: RequestOptions = {},
  ): Promise<Evidence[]> {
    return this.client.request<Evidence[]>(
      "GET",
      `/accounts/${accountID}/disputes/${disputeID}/evidence`,
      undefined,
      false,
      options,
    );
  }

  async getEvidence(
    accountID: string,
    disputeID: string,
    evidenceID: string,
    options: RequestOptions = {},
  ): Promise<Evidence> {
    return this.client.request<Evidence>(
      "GET",
      `/accounts/${accountID}/disputes/${disputeID}/evidence/${evidenceID}`,
      undefined,
      false,
      options,
    );
  }

  async getEvidenceData(
    accountID: string,
    disputeID: string,
    evidenceID: string,
    options: RequestOptions = {},
  ): Promise<Uint8Array> {
    return this.client.requestRaw(
      `/accounts/${accountID}/disputes/${disputeID}/evidence/${evidenceID}/data`,
      options,
    );
  }
}
