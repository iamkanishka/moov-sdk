/**
 * Service for the Moov auth API.
 * Auto-generated to mirror moov-go's `auth` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { AccessToken, CreateTokenRequest, RevokeTokenRequest } from "./types.js";

export class AuthService {
  constructor(private readonly client: MoovClient) {}

  async create(req: CreateTokenRequest, options: RequestOptions = {}): Promise<AccessToken> {
    return this.client.request<AccessToken>("POST", `/oauth2/token`, req, false, options);
  }

  async revoke(req: RevokeTokenRequest, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>("POST", `/oauth2/revoke`, req, false, options);
  }
}
