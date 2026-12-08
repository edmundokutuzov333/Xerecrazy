import { describe, expect, it } from "vitest";
import { calculateQuote } from "@/lib/commerce";
import { builderSteps } from "@/lib/builder-data";
import { importedProducts } from "@/lib/imported-products";

describe("Xerecrazy server quote rules", () => {
  it("uses catalogue prices on the server and totals quantities", () => {
    const product = importedProducts[0]!;
    const quote = calculateQuote({ cart: [{ href: product.href, quantity: 2 }] });
    expect(quote.subtotal).toBe(2 * Number(product.price.replace(/[^\d]/g, "")));
    expect(quote.items[0]?.title).toBe(product.title);
    expect(quote.whatsappUrl).toContain("wa.me/258879151736");
  });

  it("rejects a client supplied product that is not in the catalogue", () => {
    expect(() => calculateQuote({ cart: [{ href: "/fake/item", quantity: 1 }] })).toThrow(/catálogo/);
  });

  it("validates builder parts against the step before calculating a quote", () => {
    const processor = builderSteps[0]!.parts[0]!;
    const quote = calculateQuote({ build: [{ step: 0, id: processor.id }] });
    expect(quote.subtotal).toBe(processor.price);
    expect(() => calculateQuote({ build: [{ step: 1, id: processor.id }] })).toThrow(/etapa/);
  });

  it("rejects empty quotes, invalid quantities and duplicate builder steps", () => {
    expect(() => calculateQuote({ cart: [], build: [] })).toThrow(/pelo menos um/);
    const product = importedProducts[0]!;
    expect(() => calculateQuote({ cart: [{ href: product.href, quantity: 0 }] })).toThrow(/quantidade/);
    const processor = builderSteps[0]!.parts[0]!;
    expect(() => calculateQuote({ build: [{ step: 0, id: processor.id }, { step: 0, id: "auto" }] })).toThrow(/única escolha/);
  });
});
