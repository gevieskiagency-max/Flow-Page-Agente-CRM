/**
 * Configuração centralizada de integrações externas e ativos da marca.
 * Preencha os campos pendentes antes da publicação em produção.
 * Não exponha chaves secretas ou tokens privados neste arquivo.
 */
export interface IntegrationsConfig {
  // Analytics & Pixels (IDs públicos de mensuração)
  ga4MeasurementId: string | null;
  gtmContainerId: string | null;
  metaPixelId: string | null;

  // Canais comerciais e envio de propostas
  whatsappCommercialNumber: string | null; // Ex: '5541999999999' (apenas dígitos com DDI/DDD)
  proposalEndpointUrl: string | null; // Ex: Webhook ou endpoint HTTPS para receber solicitações

  // Ativos visuais oficiais (substitui fallback estruturado quando informados)
  officialLogoUrl: string | null; // Caminho local em /public ou URL oficial da logo Flow Genius
  crmScreenshotUrl: string | null; // Caminho local em /public ou URL da captura real do CRM

  // Endereços institucionais confirmados
  institutionalSiteUrl: string;
  crmPortalUrl: string;
}

export const INTEGRATIONS_CONFIG: IntegrationsConfig = {
  ga4MeasurementId: null,
  gtmContainerId: null,
  metaPixelId: null,
  whatsappCommercialNumber: '5541997623080',
  proposalEndpointUrl: null,
  officialLogoUrl: null,
  crmScreenshotUrl: null,
  institutionalSiteUrl: 'https://www.flowgenius.com.br/',
  crmPortalUrl: 'https://crm.flowgenius.com.br/',
};

export function hasExternalForwardingConfigured(): boolean {
  return Boolean(
    INTEGRATIONS_CONFIG.proposalEndpointUrl ||
      INTEGRATIONS_CONFIG.whatsappCommercialNumber
  );
}

export function buildWhatsappUrl(message: string): string | null {
  const digits = INTEGRATIONS_CONFIG.whatsappCommercialNumber?.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
