export const WHATSAPP_NUMBER = '5541997623080';

export const whatsappMessages = {
  start:
    'Olá! Vim pela página da Flow Genius e tenho interesse no plano *FLOW START — R$ 297/mês*. Quero contratar uma Landing Page profissional por assinatura. Como podemos começar?',

  smart:
    'Olá! Vim pela página da Flow Genius e quero contratar o plano *FLOW SMART — R$ 497/mês*, com Landing Page profissional + Agente de IA para atendimento no WhatsApp. Quero saber como funciona a implantação!',

  business:
    'Olá! Vim pela página da Flow Genius e tenho interesse no plano *FLOW BUSINESS — R$ 697/mês*. Quero a solução completa: Landing Page + Agente de IA no WhatsApp + Flow Genius CRM. Podemos conversar sobre a contratação?',

  hero:
    'Olá! Vim pela página da Flow Genius e quero conhecer as soluções de Landing Page, Agente de IA e CRM. Gostaria de ajuda para escolher o melhor plano para minha empresa.',

  header:
    'Olá! Estou acessando a página da Flow Genius e gostaria de conhecer os planos disponíveis: Flow Start, Flow Smart e Flow Business.',

  crm:
    'Olá! Conheci o Flow Genius CRM na página de vendas e tenho interesse no plano Flow Business de R$ 697/mês. Gostaria de conhecer melhor a plataforma e saber como contratar.',

  final:
    'Olá! Visitei a página da Flow Genius e quero contratar uma solução digital para minha empresa. Podemos conversar?',

  specialist:
    'Olá! Vim pela página da Flow Genius e gostaria de conversar com um especialista sobre os serviços e planos disponíveis.',

  floating:
    'Olá! Estou no site da Flow Genius e gostaria de mais informações sobre os serviços.',
} as const;

export type WhatsappMessageKey = keyof typeof whatsappMessages;

export function getWhatsAppUrl(key: WhatsappMessageKey): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessages[key])}`;
}
