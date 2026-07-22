/**
 * Service for the Moov products API.
 * Auto-generated to mirror moov-go's `products` package.
 */
import type { MoovClient, RequestOptions } from "../../core/client.js";
import type { CreateRequest, Product } from "./types.js";

export class ProductsService {
  constructor(private readonly client: MoovClient) {}

  async create(
    accountID: string,
    req: CreateRequest,
    options: RequestOptions = {},
  ): Promise<Product> {
    return this.client.request<Product>(
      "POST",
      `/accounts/${accountID}/products`,
      req,
      false,
      options,
    );
  }

  async list(accountID: string, options: RequestOptions = {}): Promise<Product[]> {
    return this.client.request<Product[]>(
      "GET",
      `/accounts/${accountID}/products`,
      undefined,
      false,
      options,
    );
  }

  async get(accountID: string, productID: string, options: RequestOptions = {}): Promise<Product> {
    return this.client.request<Product>(
      "GET",
      `/accounts/${accountID}/products/${productID}`,
      undefined,
      false,
      options,
    );
  }

  async update(
    accountID: string,
    productID: string,
    req: CreateRequest,
    options: RequestOptions = {},
  ): Promise<Product> {
    return this.client.request<Product>(
      "PUT",
      `/accounts/${accountID}/products/${productID}`,
      req,
      false,
      options,
    );
  }

  async disable(accountID: string, productID: string, options: RequestOptions = {}): Promise<void> {
    await this.client.request<void>(
      "DELETE",
      `/accounts/${accountID}/products/${productID}`,
      undefined,
      false,
      options,
    );
  }
}
