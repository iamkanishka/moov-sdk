/**
 * Service for the Moov enrichment API.
 * Auto-generated to mirror moov-go's `enrichment` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import { encodeQuery } from "../../core/query.js";
import type {
  ACHInstitutionParams,
  AddressParams,
  AddressSuggestion,
  EnrichedProfile,
  Industry,
  ProfileParams,
} from "./types.js";

export class EnrichmentService {
  constructor(private readonly client: MoovClient) {}

  async address(params: AddressParams, options: RequestOptions = {}): Promise<AddressSuggestion[]> {
    return this.client.request<AddressSuggestion[]>(
      "GET",
      `/enrichment/address` +
        encodeQuery(params as unknown as Record<string, string | number | boolean | undefined>),
      undefined,
      false,
      options,
    );
  }

  async profile(params: ProfileParams, options: RequestOptions = {}): Promise<EnrichedProfile> {
    return this.client.request<EnrichedProfile>(
      "GET",
      `/enrichment/profile` +
        encodeQuery(params as unknown as Record<string, string | number | boolean | undefined>),
      undefined,
      false,
      options,
    );
  }

  async avatar(uniqueID: string, options: RequestOptions = {}): Promise<Uint8Array> {
    return this.client.requestRaw(`/avatars/${uniqueID}`, options);
  }

  async industries(options: RequestOptions = {}): Promise<Industry[]> {
    return this.client.request<Industry[]>("GET", `/industries`, undefined, false, options);
  }

  async searchACHInstitution(
    params: ACHInstitutionParams,
    options: RequestOptions = {},
  ): Promise<unknown[]> {
    return this.client.request<unknown[]>(
      "GET",
      `/institutions/ach/search` +
        encodeQuery(params as unknown as Record<string, string | number | boolean | undefined>),
      undefined,
      false,
      options,
    );
  }
}
