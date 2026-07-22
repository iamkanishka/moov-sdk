/**
 * Service for the Moov receipts API.
 * Auto-generated to mirror moov-go's `receipts` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateRequest, Receipt } from "./types.js";

export class ReceiptsService {
  constructor(private readonly client: MoovClient) {}

  async create(req: CreateRequest, options: RequestOptions = {}): Promise<Receipt[]> {
    return this.client.request<Receipt[]>("POST", `/receipts`, req, false, options);
  }

  async list(options: RequestOptions = {}): Promise<Receipt[]> {
    return this.client.request<Receipt[]>("GET", `/receipts`, undefined, false, options);
  }
}
