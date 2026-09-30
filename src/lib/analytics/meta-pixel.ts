/**
 * Meta (Facebook) Pixel — shared id and a typed wrapper around `fbq`.
 *
 * The base code in components/analytics/MetaPixel.tsx defines `window.fbq`
 * as a queueing stub before the real library loads, so calling `trackMeta`
 * early is safe: the event is queued, not dropped. The guard only covers the
 * case where the script never ran at all (ad blockers, server render).
 */
export const META_PIXEL_ID = '1405318421733500';

type Fbq = (command: 'track' | 'trackCustom' | 'init', event: string, params?: Record<string, unknown>) => void;

declare global {
  interface Window {
    fbq?: Fbq;
  }
}

export function trackMeta(event: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined' || typeof window.fbq !== 'function') return;
  window.fbq('track', event, params);
}
