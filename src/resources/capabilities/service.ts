/**
 * Service for the Moov capabilities API.
 * Auto-generated to mirror moov-go's `capabilities` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { Capability, RequestCapabilitiesRequest } from "./types.js";

export class CapabilitiesService {
  constructor(private readonly client: MoovClient) {}

  async request(
    accountID: string,
    req: RequestCapabilitiesRequest,
    options: RequestOptions = {},
  ): Promise<Capability[]> {
    return this.client.request<Capability[]>(
      "POST",
      `/accounts/${accountID}/capabilities`,
      req,
      false,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<Capability[]> {
    return this.client.request<Capability[]>(
      "GET",
      `/accounts/${accountID}/capabilities`,
      undefined,
      false,
      options,
    );
  }

  async get(
    accountID: string,
    capabilityID: string,
    options: RequestOptions = {},
  ): Promise<Capability> {
    return this.client.request<Capability>(
      "GET",
      `/accounts/${accountID}/capabilities/${capabilityID}`,
      undefined,
      false,
      options,
    );
  }

  async disable(
    accountID: string,
    capabilityID: string,
    options: RequestOptions = {},
  ): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/capabilities/${capabilityID}`,
      undefined,
      false,
      options,
    );
  }
}
