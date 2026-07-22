/**
 * Service for the Moov onboarding API.
 * Auto-generated to mirror moov-go's `onboarding` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateInviteRequest, Invite } from "./types.js";

export class OnboardingService {
  constructor(private readonly client: MoovClient) {}

  async create(req: CreateInviteRequest, options: RequestOptions = {}): Promise<Invite> {
    return this.client.request<Invite>("POST", `/onboarding-invites`, req, false, options);
  }

  async list(options: RequestOptions = {}): Promise<Invite[]> {
    return this.client.request<Invite[]>("GET", `/onboarding-invites`, undefined, false, options);
  }

  async get(code: string, options: RequestOptions = {}): Promise<Invite> {
    return this.client.request<Invite>(
      "GET",
      `/onboarding-invites/${code}`,
      undefined,
      false,
      options,
    );
  }

  async revoke(code: string, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/onboarding-invites/${code}`,
      undefined,
      false,
      options,
    );
  }
}
