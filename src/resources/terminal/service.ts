/**
 * Service for the Moov terminal API.
 * Auto-generated to mirror moov-go's `terminal` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type {
  Application,
  Configuration,
  CreateApplicationRequest,
  CreateVersionRequest,
  Version,
} from "./types.js";

export class TerminalService {
  constructor(private readonly client: MoovClient) {}

  async create(req: CreateApplicationRequest, options: RequestOptions = {}): Promise<Application> {
    return this.client.request<Application>("POST", `/terminal-applications`, req, false, options);
  }

  async link(
    accountID: string,
    terminalApplicationID: string,
    options: RequestOptions = {},
  ): Promise<Application> {
    const body = { terminalApplicationID };
    return this.client.request<Application>(
      "POST",
      `/accounts/${accountID}/terminal-applications`,
      body,
      false,
      options,
    );
  }

  async createVersion(
    terminalApplicationID: string,
    req: CreateVersionRequest,
    options: RequestOptions = {},
  ): Promise<Version> {
    return this.client.request<Version>(
      "POST",
      `/terminal-applications/${terminalApplicationID}/versions`,
      req,
      false,
      options,
    );
  }

  async get(terminalApplicationID: string, options: RequestOptions = {}): Promise<Application> {
    return this.client.request<Application>(
      "GET",
      `/terminal-applications/${terminalApplicationID}`,
      undefined,
      false,
      options,
    );
  }

  async list(options: RequestOptions = {}): Promise<Application[]> {
    return this.client.request<Application[]>(
      "GET",
      `/terminal-applications`,
      undefined,
      false,
      options,
    );
  }

  async getLinked(
    accountID: string,
    terminalApplicationID: string,
    options: RequestOptions = {},
  ): Promise<Application> {
    return this.client.request<Application>(
      "GET",
      `/accounts/${accountID}/terminal-applications/${terminalApplicationID}`,
      undefined,
      false,
      options,
    );
  }

  async listLinked(accountID: string, options: RequestOptions = {}): Promise<Application[]> {
    return this.client.request<Application[]>(
      "GET",
      `/accounts/${accountID}/terminal-applications`,
      undefined,
      false,
      options,
    );
  }

  async getConfiguration(
    accountID: string,
    terminalApplicationID: string,
    options: RequestOptions = {},
  ): Promise<Configuration> {
    return this.client.request<Configuration>(
      "GET",
      `/accounts/${accountID}/terminal-applications/${terminalApplicationID}/configuration`,
      undefined,
      false,
      options,
    );
  }

  async delete(terminalApplicationID: string, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/terminal-applications/${terminalApplicationID}`,
      undefined,
      false,
      options,
    );
  }
}
