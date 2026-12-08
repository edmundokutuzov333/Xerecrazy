import type { BuilderPart } from "./builder-data";

export type BuilderChoice = BuilderPart | "auto" | null;
export const buildTotal = (choices: BuilderChoice[]) =>
  choices.reduce((total, choice) => total + (choice && choice !== "auto" ? choice.price : 0), 0);
export const buildCount = (choices: BuilderChoice[]) => choices.slice(0, 8).filter(Boolean).length;
export const formatMT = (price: number) =>
  new Intl.NumberFormat("pt-MZ", { maximumFractionDigits: 0 }).format(price).replace(/\u00a0/g, " ") + " MT";

export function buildMessage(names: string[], choices: BuilderChoice[]) {
  return [
    "Configuração Xerecrazy",
    ...names.flatMap((name, index) => {
      const choice = choices[index];
      return choice ? ["• " + name + ": " + (choice === "auto" ? "escolha assistida Xerecrazy" : choice.title + " — " + formatMT(choice.price))] : [];
    }),
    "Total indicativo das peças: " + formatMT(buildTotal(choices)),
    "Confirmar compatibilidade, disponibilidade, entrega e preço final.",
  ].join("\n");
}
