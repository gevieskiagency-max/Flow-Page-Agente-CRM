import { ExternalLink } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { INTEGRATIONS_CONFIG } from '../config/integrations';
import { PLANS_LIST, PlanId } from '../config/plans';
import { getWhatsAppUrl } from '../lib/whatsapp';
import { trackWhatsappClick, WhatsappTrackingPlan } from '../lib/tracking';

export type LegalModalType = 'privacy' | 'terms' | 'commercial' | null;

interface FooterProps {
  onSelectPlan?: (planId: PlanId) => void;
  onOpenContact?: () => void;
  onOpenLegal: (type: Exclude<LegalModalType, null>) => void;
}

const PLAN_WA_MAP: Record<PlanId, WhatsappTrackingPlan & ('start' | 'smart' | 'business')> = {
  FLOW_START: 'start',
  FLOW_SMART: 'smart',
  FLOW_BUSINESS: 'business',
};

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#020204] pt-12 pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10">
          <div className="max-w-xs">
            <a href="#topo" aria-label="Voltar ao topo" className="inline-block">
              <BrandLogo className="text-lg" />
            </a>
            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-zinc-400">
              Presença digital profissional, atendimento com Inteligência Artificial e gestão
              comercial integrada para empresas.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs sm:text-sm">
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                Navegação
              </h3>
              <ul className="mt-3 space-y-2 text-zinc-400">
                <li>
                  <a href="#solucao" className="hover:text-white transition-colors">
                    Solução
                  </a>
                </li>
                <li>
                  <a href="#planos" className="hover:text-white transition-colors">
                    Planos
                  </a>
                </li>
                <li>
                  <a href="#crm" className="hover:text-white transition-colors">
                    CRM
                  </a>
                </li>
                <li>
                  <a href="#duvidas" className="hover:text-white transition-colors">
                    Dúvidas
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                Planos
              </h3>
              <ul className="mt-3 space-y-2 text-zinc-400">
                {PLANS_LIST.map((plan) => {
                  const waKey = PLAN_WA_MAP[plan.id];
                  return (
                    <li key={plan.id}>
                      <a
                        href={getWhatsAppUrl(waKey)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => trackWhatsappClick(waKey, 'footer')}
                        className="hover:text-white transition-colors text-left cursor-pointer"
                      >
                        {plan.name} · {plan.formattedPrice}/mês
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                Institucional
              </h3>
              <ul className="mt-3 space-y-2 text-zinc-400">
                <li>
                  <a
                    href={getWhatsAppUrl('specialist')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsappClick('general', 'footer')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Falar com especialista
                  </a>
                </li>
                <li>
                  <a
                    href={INTEGRATIONS_CONFIG.institutionalSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-white transition-colors"
                  >
                    <span>Site oficial</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Privacidade
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Termos de Uso
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('commercial')}
                    className="hover:text-white transition-colors text-left cursor-pointer"
                  >
                    Dados comerciais
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/[0.06] pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
          <p>Flow Genius · Estrutura digital, IA e CRM para empresas.</p>
          <a
            href={INTEGRATIONS_CONFIG.institutionalSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-300 transition-colors"
          >
            www.flowgenius.com.br
          </a>
        </div>
      </div>
    </footer>
  );
}
