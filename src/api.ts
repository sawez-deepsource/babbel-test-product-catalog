// API layer for product catalog

import { Product, calculate_total, validate_product } from "./catalog";

// Babbel has @typescript-eslint/no-namespace with allowDeclarations
namespace ApiResponse {
  export interface Success<T> {
    status: "ok";
    data: T;
  }
  export interface Error {
    status: "error";
    message: string;
  }
}

type Response<T> = ApiResponse.Success<T> | ApiResponse.Error;

// Babbel has @typescript-eslint/no-unused-vars with argsIgnorePattern: ^_
async function handle_request(
  _req: unknown,
  products: Product[]
): Promise<Response<{ total: number }>> {
  for (const p of products) {
    const valid = await validate_product(p);
    if (!valid) {
      return { status: "error", message: `Invalid product: ${p.product_id}` };
    }
  }

  const total = calculate_total(products, false);
  return { status: "ok", data: { total } };
}

// Babbel has @typescript-eslint/non-nullable-type-assertion-style: off
function ensure_product(product: Product | null): Product {
  if (product === null) {
    throw new Error("Product not found");
  }
  return product as Product;
}

// Babbel has @typescript-eslint/require-await: off
async function get_version(): Promise<string> {
  return "1.0.0";
}

export { handle_request, ensure_product, get_version, Response };
