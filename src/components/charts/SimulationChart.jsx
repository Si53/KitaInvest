/**
 * Komponen Grafik Garis Simulasi Finansial - KitaInvest
 * Agent 5: Financial Engine & Chart.js
 * Domain: /src/components/charts/
 *
 * Mematuhi RULES.md Bagian 4.C:
 * - Grafik garis (Line Chart) dengan sumbu X = Bulan (0 s.d. N) dan sumbu Y = Rupiah.
 * - Menampilkan 3 garis sekaligus dengan legenda jelas:
 *   1. Akumulasi Dana (Modal Sendiri)
 *   2. Saldo Nominal (Modal + Pertumbuhan Majemuk)
 *   3. Daya Beli (Daya Beli setelah terdiskon inflasi)
 * - Responsif di layar laptop dan ponsel.
 */

import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { formatRupiah } from '../../engine/calculator.js';

// Registrasi modul Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export function SimulationChart({
  monthlyData = [],
  targetDana = 0,
  namaTujuan = 'Rencana Dana',
}) {
  const [compact, setCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const size = window.matchMedia('(max-width: 600px)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setCompact(size.matches);
      setReducedMotion(motion.matches);
    };
    sync();
    size.addEventListener('change', sync);
    motion.addEventListener('change', sync);
    return () => {
      size.removeEventListener('change', sync);
      motion.removeEventListener('change', sync);
    };
  }, []);

  if (!monthlyData || monthlyData.length === 0) {
    return (
      <div className="chart-empty-state">
        <p>Data simulasi tidak tersedia. Silakan masukkan parameter rencana dana.</p>
      </div>
    );
  }

  // Label Sumbu X: Bulan 0, Bulan 1, ... Bulan N
  const labels = monthlyData.map((d) => `Bln ${d.bulan}`);

  const datasets = [
    {
      label: 'Saldo nominal',
      data: monthlyData.map((d) => d.saldoNominal),
      borderColor: '#007b2a', // --green in main.css
      backgroundColor: 'rgba(0, 123, 42, 0.14)',
      borderWidth: 3,
      pointRadius: monthlyData.length > 36 ? 0 : 2,
      pointHoverRadius: 6,
      tension: 0.2,
      fill: true,
    },
    {
      label: 'Modal sendiri',
      data: monthlyData.map((d) => d.akumulasiModal),
      borderColor: '#3B82F6', // Vibrant Blue
      backgroundColor: 'rgba(59, 130, 246, 0.06)',
      borderWidth: 2.5,
      borderDash: [5, 5],
      pointRadius: monthlyData.length > 36 ? 0 : 2,
      pointHoverRadius: 5,
      tension: 0,
      fill: false,
    },
    {
      label: 'Daya beli riil',
      data: monthlyData.map((d) => d.dayaBeli),
      borderColor: '#F59E0B', // Amber / Gold
      backgroundColor: 'transparent',
      borderWidth: 2,
      pointRadius: monthlyData.length > 36 ? 0 : 2,
      pointHoverRadius: 5,
      tension: 0.2,
      fill: false,
    },
  ];

  // Garis Target Dana (Target Horizontal Guide jika target > 0)
  if (targetDana > 0) {
    datasets.push({
      label: 'Target dana',
      data: monthlyData.map(() => targetDana),
      borderColor: '#ef4444', // Merah
      borderWidth: 1.5,
      borderDash: [3, 3],
      pointRadius: 0,
      pointHoverRadius: 0,
      fill: false,
    });
  }

  const chartData = {
    labels,
    datasets,
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: reducedMotion ? false : { duration: 220 },
    layout: {
      padding: {
        left: compact ? 0 : 12,
        right: compact ? 2 : 8,
        top: 0,
        bottom: 0,
      },
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top',
        align: 'start',
        labels: {
          boxWidth: compact ? 12 : 16,
          boxHeight: 12,
          usePointStyle: false,
          color: '#334155',
          font: {
            family: 'system-ui, sans-serif',
            size: 13,
            weight: '600',
          },
          padding: compact ? 12 : 16,
        },
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.92)',
        titleColor: '#f8fafc',
        bodyColor: '#f8fafc',
        padding: 12,
        cornerRadius: 8,
        titleFont: {
          size: 13,
          weight: '700',
        },
        bodyFont: {
          size: 13,
        },
        callbacks: {
          label: function (context) {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            return ` ${label}: ${formatRupiah(value)}`;
          },
        },
      },
      title: {
        display: false,
        text: `Grafik Pertumbuhan: ${namaTujuan}`,
      },
    },
    scales: {
      x: {
        grid: {
          color: '#f1f5f9',
        },
        ticks: {
          color: '#64748b',
          font: {
            size: 11,
          },
          maxTicksLimit: compact ? 4 : 8,
          maxRotation: 0,
        },
        title: {
          display: true,
          text: 'Jangka Waktu (Bulan)',
          color: '#64748b',
          font: {
            size: 13,
            weight: '600',
          },
        },
      },
      y: {
        grid: {
          color: '#f1f5f9',
        },
        ticks: {
          color: '#64748b',
          font: {
            size: 11,
          },
          maxTicksLimit: compact ? 5 : 9,
          callback: function (val) {
            return compact || val >= 1000000
              ? 'Rp' + new Intl.NumberFormat('id-ID', { notation: 'compact', maximumFractionDigits: 1 }).format(val)
              : formatRupiah(val);
          },
        },
        title: {
          display: !compact,
          text: 'Jumlah Dana (Rupiah)',
          color: '#64748b',
          font: {
            size: 13,
            weight: '600',
          },
        },
      },
    },
  };

  return (
    <div className="chart-canvas-wrapper" >
      <Line data={chartData} options={chartOptions} role="img" aria-label={`Grafik ${namaTujuan}: perbandingan saldo nominal, modal sendiri, daya beli riil, dan target dana dari bulan ke bulan. Rincian tersedia pada tabel hasil simulasi.`} />
    </div>
  );
}

export default SimulationChart;
