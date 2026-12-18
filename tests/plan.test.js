import { expect, it } from 'vitest';
import { calculateSimulation } from '../src/engine/calculator.js';
import { suggestedDeposit } from '../src/pages/simulation/plan.js';

const laptop = {
  danaAwal: 1000000, targetDana: 12000000, setoranBulanan: 400000,
  jangkaWaktuBulan: 24, pertumbuhanTahunan: 12, inflasiTahunan: 5, rateUnit: 'percent',
};

it.each([12, 0, -5, 0.5])('setoran minimum mencapai target pada pertumbuhan %s%%', pertumbuhanTahunan => {
  const params = { ...laptop, pertumbuhanTahunan };
  const amount = suggestedDeposit(calculateSimulation(params));
  expect(Number.isSafeInteger(amount)).toBe(true);
  expect(calculateSimulation({ ...params, setoranBulanan: amount }).tercapai).toBe(true);
  expect(calculateSimulation({ ...params, setoranBulanan: amount - 1 }).tercapai).toBe(false);
});

it('tidak menyarankan kenaikan saat target tercapai', () => {
  expect(suggestedDeposit(calculateSimulation({ ...laptop, setoranBulanan: 400798 }))).toBeNull();
});

it('memeriksa saldo akhir meskipun dana awal memenuhi target', () => {
  const params = { ...laptop, danaAwal: laptop.targetDana, setoranBulanan: 0, pertumbuhanTahunan: -5 };
  const plan = calculateSimulation(params);
  expect(plan.bulanTercapai).toBe(0);
  expect(plan.tercapai).toBe(false);
  expect(calculateSimulation({ ...params, setoranBulanan: suggestedDeposit(plan) }).tercapai).toBe(true);
});
