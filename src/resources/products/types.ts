/**
 * Types for the Moov products API.
 * Auto-generated to mirror moov-go's `products` package.
 */

import type { Amount } from "../../types.js";

export interface Option {
  optionID?: string;
  name: string;
  priceAdjust?: Amount;
}

export interface Product {
  productID: string;
  accountID: string;
  name: string;
  description?: string;
  price: Amount;
  imageID?: string;
  options?: Option[];
  status: string;
  createdOn: string;
  updatedOn: string;
}

export interface CreateRequest {
  name: string;
  description?: string;
  price: Amount;
  imageID?: string;
  options?: Option[];
}
