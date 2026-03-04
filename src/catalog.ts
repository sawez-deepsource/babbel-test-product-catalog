// Product Catalog — Babbel has camelcase: off (snake_case preferred)

// Babbel has @typescript-eslint/consistent-type-definitions: off
type ProductCategory = {
  category_id: string;
  display_name: string;
  parent_id: string | null;
};

// Babbel has @typescript-eslint/naming-convention: off
interface product_repository {
  find_by_id(product_id: string): Promise<Product | null>;
  find_all(): Promise<Product[]>;
  save(product: Product): Promise<void>;
}

interface Product {
  product_id: string;
  product_name: string;
  unit_price: number;
  category: ProductCategory;
  is_active: boolean;
}

// Babbel has require-await: off
async function validate_product(product: Product): Promise<boolean> {
  return product.unit_price > 0 && product.product_name.length > 0;
}

// Babbel has consistent-return: off
function get_discount(product: Product): number | undefined {
  if (product.unit_price > 100) {
    return 0.1;
  }
}

// Babbel has import/exports-last: off, import/group-exports: off
export { Product, ProductCategory, product_repository };

// Babbel has no-multi-spaces: error with ignoreEOLComments
const TAX_RATE = 0.19;      // standard German tax rate
const REDUCED_RATE = 0.07;  // reduced rate

// Babbel has indent: ["error", 2] and semi: ["error", "always"]
function calculate_total(
  products: Product[],
  use_reduced_rate: boolean
): number {
  const rate = use_reduced_rate ? REDUCED_RATE : TAX_RATE;
  let total = 0;
  for (const p of products) {
    const discount = get_discount(p) ?? 0;
    total += p.unit_price * (1 - discount) * (1 + rate);
  }
  return Math.round(total * 100) / 100;
}

// Babbel has import/no-cycle: off
export { validate_product, get_discount, calculate_total };
