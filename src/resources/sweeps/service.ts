/**
 * Service for the Moov sweeps API.
 * Auto-generated to mirror moov-go's `sweeps` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateConfigRequest, Sweep, SweepConfig, UpdateConfigRequest } from "./types.js";

export class SweepsService {
  constructor(private readonly client: MoovClient) {}

  async createConfig(
    accountID: string,
    req: CreateConfigRequest,
    options: RequestOptions = {},
  ): Promise<SweepConfig> {
    return this.client.request<SweepConfig>(
      "POST",
      `/accounts/${accountID}/sweep-configs`,
      req,
      false,
      options,
    );
  }

  async get(
    accountID: string,
    walletID: string,
    sweepID: string,
    options: RequestOptions = {},
  ): Promise<Sweep> {
    return this.client.request<Sweep>(
      "GET",
      `/accounts/${accountID}/wallets/${walletID}/sweeps/${sweepID}`,
      undefined,
      false,
      options,
    );
  }

  async getConfig(
    accountID: string,
    sweepConfigID: string,
    options: RequestOptions = {},
  ): Promise<SweepConfig> {
    return this.client.request<SweepConfig>(
      "GET",
      `/accounts/${accountID}/sweep-configs/${sweepConfigID}`,
      undefined,
      false,
      options,
    );
  }

  async list(accountID: string, walletID: string, options: RequestOptions = {}): Promise<Sweep[]> {
    return this.client.request<Sweep[]>(
      "GET",
      `/accounts/${accountID}/wallets/${walletID}/sweeps`,
      undefined,
      false,
      options,
    );
  }

  async listConfigs(accountID: string, options: RequestOptions = {}): Promise<SweepConfig[]> {
    return this.client.request<SweepConfig[]>(
      "GET",
      `/accounts/${accountID}/sweep-configs`,
      undefined,
      false,
      options,
    );
  }

  async updateConfig(
    accountID: string,
    sweepConfigID: string,
    req: UpdateConfigRequest,
    options: RequestOptions = {},
  ): Promise<SweepConfig> {
    return this.client.request<SweepConfig>(
      "PATCH",
      `/accounts/${accountID}/sweep-configs/${sweepConfigID}`,
      req,
      false,
      options,
    );
  }
}
