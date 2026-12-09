import { describe, expect, it } from 'vitest';
import { builderSteps } from '@/lib/builder-data';
import { buildCount, buildMessage, buildTotal } from '@/lib/builder-logic';
describe('Captured PC configuration', () => {
  it('sums selected processor and motherboard prices without charging automatic choices', () => {
    const cpu = builderSteps[0]?.parts[0]; const board = builderSteps[1]?.parts[0];
    if (!cpu || !board) throw new Error('Captured components missing');
    expect(buildTotal([cpu, board, 'auto', null])).toBe(27400);
  });
  it('counts eight core components separately from optional extra fans', () => {
    expect(buildCount(['auto', 'auto', 'auto', 'auto', 'auto', 'auto', 'auto', 'auto', 'auto'])).toBe(8);
  });
  it('includes chosen component and actual price in the quotation', () => {
    const cpu = builderSteps[0]?.parts[0]; if (!cpu) throw new Error('Processor missing');
    const message = buildMessage(['Processador', 'Motherboard'], [cpu, 'auto']);
    expect(message).toContain('AMD Ryzen 5 5500 6-Core AM4 Processor');
    expect(message).toContain('12 600 MT');
    expect(message).toContain('Motherboard: a Xerecrazy escolhe');
  });
});
