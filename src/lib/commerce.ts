import { builderSteps } from "./builder-data";
import { importedProducts } from "./imported-products";

export type CartRequestLine = { href: string; quantity: number };
export type BuildRequestLine = { step: number; id: string };
export type QuoteRequest = { cart?: CartRequestLine[]; build?: BuildRequestLine[] };

export type QuoteLine = {
  key: string;
  title: string;
  quantity: number;
  priceUnit: number;
  lineTotal: number;
  source: "catalog" | "builder";
};

export type OrderQuote = {
  currency: "MZN";
  subtotal: number;
  formattedSubtotal: string;
  items: QuoteLine[];
  whatsappUrl: string;
};

export function parseMeticalPrice(price: string): number {
  const value = Number(price.replace(/[^\d]/g, ""));
  if (!Number.isSafeInteger(value) || value < 0) throw new Error("Preço de produto inválido.");
  return value;
}

export function formatMeticalPrice(value: number): string {
  return new Intl.NumberFormat("pt-MZ", { maximumFractionDigits: 0 })
    .format(value)
    .replace(/\u00a0/g, " ") + " MT";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function calculateQuote(payload: unknown): OrderQuote {
  if (!isRecord(payload)) throw new Error("O pedido de orçamento é inválido.");
  const cartInput = payload.cart ?? [];
  const buildInput = payload.build ?? [];
  if (!Array.isArray(cartInput) || cartInput.length > 40) throw new Error("O carrinho deve ter até 40 linhas.");
  if (!Array.isArray(buildInput) || buildInput.length > builderSteps.length) throw new Error("A configuração do PC excede os passos disponíveis.");
  if (cartInput.length === 0 && buildInput.length === 0) throw new Error("Selecciona pelo menos um produto ou uma peça.");

  const items: QuoteLine[] = [];
  const quantities = new Map<string, number>();
  for (const entry of cartInput) {
    if (!isRecord(entry) || typeof entry.href !== "string") throw new Error("Uma linha do carrinho não é válida.");
    const quantity = entry.quantity;
    if (!Number.isInteger(quantity) || (quantity as number) < 1 || (quantity as number) > 5) {
      throw new Error("Cada produto aceita uma quantidade entre 1 e 5.");
    }
    const product = importedProducts.find((candidate) => candidate.href === entry.href);
    if (!product) throw new Error("Há um produto que não pertence ao catálogo actual.");
    quantities.set(product.href, (quantities.get(product.href) ?? 0) + (quantity as number));
  }

  for (const [href, quantity] of quantities) {
    if (quantity > 5) throw new Error("A quantidade total por produto não pode passar de 5.");
    const product = importedProducts.find((candidate) => candidate.href === href);
    if (!product) throw new Error("Produto indisponível.");
    const priceUnit = parseMeticalPrice(product.price);
    items.push({ key: href, title: product.title, quantity, priceUnit, lineTotal: priceUnit * quantity, source: "catalog" });
  }

  const selectedSteps = new Set<number>();
  for (const entry of buildInput) {
    if (!isRecord(entry) || !Number.isInteger(entry.step) || typeof entry.id !== "string") {
      throw new Error("Uma peça do montador não é válida.");
    }
    const stepIndex = entry.step as number;
    if (stepIndex < 0 || stepIndex >= builderSteps.length || selectedSteps.has(stepIndex)) {
      throw new Error("Cada etapa do montador pode ter uma única escolha.");
    }
    selectedSteps.add(stepIndex);
    if (entry.id === "auto") {
      items.push({
        key: "build:" + stepIndex + ":auto",
        title: builderSteps[stepIndex]!.name + " — escolha assistida Xerecrazy",
        quantity: 1,
        priceUnit: 0,
        lineTotal: 0,
        source: "builder",
      });
      continue;
    }
    const part = builderSteps[stepIndex]!.parts.find((candidate) => candidate.id === entry.id);
    if (!part) throw new Error("A peça não pertence à etapa seleccionada.");
    items.push({
      key: "build:" + stepIndex + ":" + part.id,
      title: part.title,
      quantity: 1,
      priceUnit: part.price,
      lineTotal: part.price,
      source: "builder",
    });
  }

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  if (!Number.isSafeInteger(subtotal)) throw new Error("O orçamento excede o limite permitido.");
  const message = [
    "Olá Xerecrazy! Quero confirmar este setup:",
    ...items.map((item) => "• " + item.title + (item.quantity > 1 ? " × " + item.quantity : "") + " — " + formatMeticalPrice(item.lineTotal)),
    "Subtotal de referência: " + formatMeticalPrice(subtotal),
    "Podem confirmar compatibilidade, disponibilidade, entrega e preço final?",
  ].join("\n");

  return {
    currency: "MZN",
    subtotal,
    formattedSubtotal: formatMeticalPrice(subtotal),
    items,
    whatsappUrl: "https://wa.me/258879151736?text=" + encodeURIComponent(message),
  };
}
