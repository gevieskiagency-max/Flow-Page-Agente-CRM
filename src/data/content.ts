export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const COMPACT_FAQ_ITEMS: FaqItem[] = [
  {
    id: 'incluso-assinatura',
    question: 'O que está incluso na assinatura?',
    answer:
      'O Flow Start entrega Landing Page profissional, hospedagem, manutenção, formulário e contato por WhatsApp. O Flow Smart soma o agente de IA para WhatsApp com qualificação inicial e encaminhamento humano. O Flow Business inclui toda a estrutura anterior mais acesso ao Flow Genius CRM com inbox, funil de vendas, contatos, tarefas, agenda e painel de desempenho.',
  },
  {
    id: 'taxa-desenvolvimento',
    question: 'Existe taxa de desenvolvimento?',
    answer:
      'Não há taxa adicional de desenvolvimento ou implantação dentro do escopo contratado para os três planos. Solicitações fora do escopo padrão são avaliadas previamente conforme o projeto.',
  },
  {
    id: 'como-funciona-ia',
    question: 'Como funciona o agente de IA?',
    answer:
      'Nos planos Flow Smart e Flow Business, o agente responde dúvidas frequentes pelo WhatsApp, realiza a qualificação inicial de interessados conforme as orientações configuradas e encaminha a conversa para atendimento humano. O uso segue os limites operacionais do plano e eventuais tarifas externas aplicáveis, confirmados antes da ativação.',
  },
  {
    id: 'plano-crm',
    question: 'Qual plano inclui o CRM?',
    answer:
      'O acesso ao Flow Genius CRM está incluído exclusivamente no plano Flow Business (R$ 697/mês), reunindo Inbox, funil de vendas, gestão de contatos, tarefas, agenda e painel de desempenho.',
  },
  {
    id: 'cancelamento',
    question: 'Como funciona o cancelamento?',
    answer:
      'As regras de cancelamento, aviso prévio, permanência e desativação dos serviços vinculados à assinatura dependem da confirmação das condições contratuais do plano escolhido no momento da contratação.',
  },
];

export const CRM_NAV_SECTIONS = [
  {
    group: 'Atendimento',
    items: ['Inbox', 'Radar', 'Agenda', 'Respostas rápidas'],
  },
  {
    group: 'Gestão comercial',
    items: ['Funis', 'Contatos', 'Tarefas', 'Pipeline'],
  },
  {
    group: 'Inteligência artificial',
    items: ['Agentes', 'Follow-ups', 'Casos'],
  },
  {
    group: 'Integrações e análise',
    items: ['Conexões', 'Webhooks', 'Desempenho', 'Meta Ads', 'Atividades'],
  },
];
