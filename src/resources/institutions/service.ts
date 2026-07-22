/**
 * Service for the Moov institutions API.
 * Auto-generated to mirror moov-go's `institutions` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import { encodeQuery } from "../../core/query.js";
import type { Institution, SearchParams } from "./types.js";

export class InstitutionsService {
  constructor(private readonly client: MoovClient) {}

  async search(params: SearchParams, options: RequestOptions = {}): Promise<Institution[]> {
    return this.client.request<Institution[]>(
      "GET",
      `/institutions` +
        encodeQuery(params as unknown as Record<string, string | number | boolean | undefined>),
      undefined,
      false,
      options,
    );
  }
}
