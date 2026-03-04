import { describe, it, expect } from "@jest/globals";
import { calculate_total, validate_product } from "../src/catalog";

describe("catalog", () => {
  const sample_product = {
    product_id: "p1",
    product_name: "Test Product",
    unit_price: 50,
    category: { category_id: "c1", display_name: "Test", parent_id: null },
    is_active: true,
  };

  it("calculates total correctly", () => {
    const total = calculate_total([sample_product], false);
    expect(total).toBeGreaterThan(0);
  });

  it("validates products", async () => {
    const valid = await validate_product(sample_product);
    expect(valid).toBe(true);
  });

  // Babbel has unicorn/consistent-function-scoping with checkArrowFunctions: false in test overrides
  it("handles edge cases", () => {
    const make_product = (price: number) => ({
      ...sample_product,
      unit_price: price,
    });
    expect(calculate_total([make_product(0)], false)).toBe(0);
  });
});
