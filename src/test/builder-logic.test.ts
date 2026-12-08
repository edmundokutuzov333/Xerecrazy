import { describe, expect, it } from "vitest";
import { builderSteps } from "@/lib/builder-data";
import { buildCount, buildMessage, buildTotal } from "@/lib/builder-logic";

describe("PC builder calculations", () => {
  it("sums selected processor and motherboard prices without charging assisted choices", () => {
    const cpu = builderSteps[0]?.parts[0];
    const board = builderSteps[1]?.parts[0];
    if (!cpu || !board) throw new Error("Builder parts are missing");
    expect(buildTotal([cpu, board, "auto", null])).toBe(27400);
  });

  it("counts eight core components separately from the optional extra fan step", () => {
    expect(buildCount(["auto", "auto", "auto", "auto", "auto", "auto", "auto", "auto", "auto"])).toBe(8);
  });

  it("builds a Xerecrazy quote with canonical component prices", () => {
    const cpu = builderSteps[0]?.parts[0];
    if (!cpu) throw new Error("Processor is missing");
    const message = buildMessage(["Processador", "Motherboard"], [cpu, "auto"]);
    expect(message).toContain("AMD Ryzen 5 5500 6-Core AM4 Processor");
    expect(message).toContain("12 600 MT");
    expect(message).toContain("Motherboard: escolha assistida Xerecrazy");
  });
});
