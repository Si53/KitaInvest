import React from 'react';
import { it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { readRoute, pageHref } from '../src/utils/routes.js';
import { computeGamification } from '../src/utils/storage.js';
import { TOPICS } from '../src/data/topics/topicsData.js';
import { validateSimulationInput } from '../src/engine/calculator.js';
import { InfographicCard } from '../src/components/media/InfographicCard.jsx';

it('hanya menghitung ID topik sah dan unik serta skor valid', () => {
  const state = computeGamification([1,1,2,7,null], {1: 0, 2: 150, 7: 100});
  expect(state.progressPercent).toBe(40);
  expect(state.quizScores).toEqual({1: 0});
  expect(computeGamification('12345').completedTopics).toEqual([]);
});

it('membuka alamat materi secara langsung dan menangani tautan tidak dikenal', () => {
  for (const topic of TOPICS) {
    expect(readRoute(pageHref('learning', topic.id))).toEqual({page: 'learning', topicId: topic.id});
  }
  expect(readRoute('#/belajar/99').page).toBe('home');
  expect(readRoute('#/simulasi').page).toBe('simulation');
});

it('setoran 36 bulan memenuhi target laptop dengan pembulatan rupiah', () => {
  const amount = TOPICS[1].simulationCase.table.rows[2][2];
  expect(Number(amount.replace(/\D/g,''))).toBe(Math.ceil(12000000/36));
});

it('tabel pertumbuhan cocok dengan rumus nilai masa depan anuitas biasa', () => {
  const rate = 1.12 ** (1/12) - 1;
  for (const [label, , balance] of TOPICS[3].simulationCase.table.rows) {
    const factor = (1 + rate) ** Number(label.split(' ')[1]);
    expect(Number(balance.replace(/\D/g,''))).toBe(Math.round(1e6 * factor + 25e4 * (factor - 1) / rate));
  }
  expect(TOPICS[3].simulationCase.takeaway).toContain('26,8%');
});

it('infografik inflasi menampilkan daya beli tiga tahun yang sama dengan tabel', () => {
  const html = renderToStaticMarkup(<InfographicCard danaAwal={10000000} setoranBulanan={0} pertumbuhanTahunan={0} inflasiTahunan={5} />);
  expect(html).toContain('Rp8.638.376');
  expect(html).toContain(TOPICS[4].simulationCase.table.rows[2][2]);
  expect(html).not.toContain('Bunga Majemuk');
});

it.each([['pertumbuhanTahunan',''], ['inflasiTahunan','abc'], ['targetDana',Infinity], ['danaAwal',''], ['setoranBulanan','']])('menolak %s yang tidak valid', (key, value) => {
  const simulation = {namaTujuan:'Tes', targetDana:1000, danaAwal:0, setoranBulanan:100,
    jangkaWaktuBulan:12, rateUnit:'percent', inflasiTahunan:0, pertumbuhanTahunan:0};
  expect(validateSimulationInput(simulation).isValid).toBe(true);
  expect(validateSimulationInput({...simulation, [key]:value}).errors[key]).toBeTruthy();
});
