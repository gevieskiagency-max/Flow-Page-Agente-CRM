import { INTEGRATIONS_CONFIG } from '../config/integrations';
import { PlanId } from '../config/plans';

export type TrackingEventName =
  | 'page_view'
  | 'view_pricing'
  | 'select_plan'
  | 'click_whatsapp'
  | 'begin_checkout'
  | 'generate_lead';

export type WhatsappTrackingPlan = 'start' | 'smart' | 'business' | 'general';
export type WhatsappTrackingSource =
  | 'hero'
  | 'header'
  | 'pricing'
  | 'crm'
  | 'footer'
  | 'floating';

export interface TrackingPayload {
  plan?: WhatsappTrackingPlan;
  plan_id?: PlanId;
  plan_name?: string;
  value?: number;
  currency?: string;
  source?: string;
  [key: string]: string | number | boolean | undefined;
}

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

/**
 * Dispara eventos padronizados para GA4, Google Tag Manager e Meta Pixel
 * quando os respectivos contêineres/IDs estiverem configurados no ambiente.
 */
export function trackEvent(
  eventName: TrackingEventName,
  payload: TrackingPayload = {}
): void {
  if (typeof window === 'undefined') return;

  const eventData: Record<string, unknown> = {
    event: eventName,
    ...payload,
    timestamp: new Date().toISOString(),
  };

  if (INTEGRATIONS_CONFIG.gtmContainerId && Array.isArray(window.dataLayer)) {
    window.dataLayer.push(eventData);
  }

  if (INTEGRATIONS_CONFIG.ga4MeasurementId && typeof window.gtag === 'function') {
    window.gtag('event', eventName, payload);
  }

  if (INTEGRATIONS_CONFIG.metaPixelId && typeof window.fbq === 'function') {
    const metaEventMap: Record<TrackingEventName, string> = {
      page_view: 'PageView',
      view_pricing: 'ViewContent',
      select_plan: 'AddToCart',
      click_whatsapp: 'Contact',
      begin_checkout: 'InitiateCheckout',
      generate_lead: 'Lead',
    };
    window.fbq('track', metaEventMap[eventName], payload);
  }
}

export function trackWhatsappClick(
  plan: WhatsappTrackingPlan,
  source: WhatsappTrackingSource
): void {
  trackEvent('click_whatsapp', { plan, source });
}
