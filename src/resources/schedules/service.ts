/**
 * Service for the Moov schedules API.
 * Auto-generated to mirror moov-go's `schedules` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateRequest, Occurrence, Schedule } from "./types.js";

export class SchedulesService {
  constructor(private readonly client: MoovClient) {}

  async create(
    accountID: string,
    req: CreateRequest,
    options: RequestOptions = {},
  ): Promise<Schedule> {
    return this.client.request<Schedule>(
      "POST",
      `/accounts/${accountID}/schedules`,
      req,
      false,
      options,
    );
  }

  async update(
    accountID: string,
    scheduleID: string,
    req: CreateRequest,
    options: RequestOptions = {},
  ): Promise<Schedule> {
    return this.client.request<Schedule>(
      "PUT",
      `/accounts/${accountID}/schedules/${scheduleID}`,
      req,
      false,
      options,
    );
  }

  async get(
    accountID: string,
    scheduleID: string,
    options: RequestOptions = {},
  ): Promise<Schedule> {
    return this.client.request<Schedule>(
      "GET",
      `/accounts/${accountID}/schedules/${scheduleID}`,
      undefined,
      false,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<Schedule[]> {
    return this.client.request<Schedule[]>(
      "GET",
      `/accounts/${accountID}/schedules`,
      undefined,
      false,
      options,
    );
  }

  async getOccurrence(
    accountID: string,
    scheduleID: string,
    occurrenceFilter: string,
    options: RequestOptions = {},
  ): Promise<Occurrence> {
    return this.client.request<Occurrence>(
      "GET",
      `/accounts/${accountID}/schedules/${scheduleID}/occurrences/${occurrenceFilter}`,
      undefined,
      false,
      options,
    );
  }

  async cancel(accountID: string, scheduleID: string, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/schedules/${scheduleID}`,
      undefined,
      false,
      options,
    );
  }
}
