export type PlanId = 'FLOW_START' | 'FLOW_SMART' | 'FLOW_BUSINESS';

export interface PlanConfig {
  id: PlanId;
  name: string;
  shortName: string;
  priceMonthly: number;
  formattedPrice: string;
  checkoutUrl: string | null;
  recommended?: boolean;
  badge?: string;
  headline: string;
  features: string[];
  ctaLabel: string;
}

export const PLANS_CONFIG: Record<PlanId, PlanConfig> = {
  FLOW_START: {
    id: 'FLOW_START',
    name: 'Flow Start',
    shortName: 'Start',
    priceMonthly: 297,
    formattedPrice: 'R$ 297',
    checkoutUrl: null, // Pendente: inserir URL de checkout externo quando disponível
    headline: 'Para colocar sua empresa no digital.',
    features: [
      'Landing Page profissional',
      'Hospedagem e manutenção',
      'Formulário e WhatsApp',
      'Layout responsivo',
    ],
    ctaLabel: 'ESCOLHER START',
  },
  FLOW_SMART: {
    id: 'FLOW_SMART',
    name: 'Flow Smart',
    shortName: 'Smart',
    priceMonthly: 497,
    formattedPrice: 'R$ 497',
    checkoutUrl: null, // Pendente: inserir URL de checkout externo quando disponível
    recommended: true,
    badge: 'MAIS RECOMENDADO',
    headline: 'Para captar e atender melhor.',
    features: [
      'Tudo do Start',
      'Agente de IA no WhatsApp',
      'Respostas automáticas',
      'Qualificação inicial',
    ],
    ctaLabel: 'QUERO SITE + IA',
  },
  FLOW_BUSINESS: {
    id: 'FLOW_BUSINESS',
    name: 'Flow Business',
    shortName: 'Business',
    priceMonthly: 697,
    formattedPrice: 'R$ 697',
    checkoutUrl: null, // Pendente: inserir URL de checkout externo quando disponível
    headline: 'Para profissionalizar sua operação.',
    features: [
      'Tudo do Smart',
      'Flow Genius CRM',
      'Inbox e pipeline',
      'Contatos e tarefas',
    ],
    ctaLabel: 'QUERO A SOLUÇÃO COMPLETA',
  },
};

export const PLANS_LIST: PlanConfig[] = [
  PLANS_CONFIG.FLOW_START,
  PLANS_CONFIG.FLOW_SMART,
  PLANS_CONFIG.FLOW_BUSINESS,
];
