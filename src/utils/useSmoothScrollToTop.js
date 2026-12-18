import { useEffect } from 'react';

/**
 * Custom Hook useSmoothScrollToTop - KitaInvest
 * Agent 2: Core App & Flow & Agent 7: UI/UX Audit & Polish
 *
 * Kembali ke bagian atas saat halaman atau topik berubah. Pada layar kecil
 * dan preferensi reduced motion, perpindahan langsung menghindari animasi panjang.
 *
 * @param {Array} dependencies
 */
export function useSmoothScrollToTop(dependencies = []) {
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      const instant = window.matchMedia?.('(max-width: 1024px), (prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: instant ? 'instant' : 'smooth' });
    }
  }, dependencies);
}

export default useSmoothScrollToTop;
