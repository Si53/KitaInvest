import { calculateSimulation } from '../../engine/calculator.js';

// Future value of one extra rupiah deposited at each month-end.
export function suggestedDeposit(plan) {
  if (plan.tercapai) return null;
  let factor = 0;
  for (let month = 0; month < plan.jangkaWaktuBulan; month++) {
    factor = factor * (1 + plan.rBulanan) + 1;
  }
  const amount = Math.ceil(plan.setoranBulanan + plan.kekuranganDana / factor);
  if (!Number.isSafeInteger(amount)) return null;
  // Verify against the same calculator including its floating point rounding.
  const meetsGoal = setoranBulanan => calculateSimulation({
    danaAwal: plan.danaAwal, targetDana: plan.targetDana, setoranBulanan,
    jangkaWaktuBulan: plan.jangkaWaktuBulan, pertumbuhanTahunan: plan.rTahunan * 100,
    rateUnit: 'percent',
  }).tercapai;
  if (amount > plan.setoranBulanan + 1 && meetsGoal(amount - 1)) return amount - 1;
  if (meetsGoal(amount)) return amount;
  return Number.isSafeInteger(amount + 1) && meetsGoal(amount + 1) ? amount + 1 : null;
}
