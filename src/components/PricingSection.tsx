import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { PLANS_LIST, PlanId } from '../config/plans';
import { getWhatsAppUrl } from '../lib/whatsapp';
import { trackWhatsappClick, WhatsappTrackingPlan } from '../lib/tracking';

interface PricingSectionProps {
  onSelectPlan?: (planId: PlanId) => void;
}

const PLAN_WHATSAPP_KEY: Record<PlanId, WhatsappTrackingPlan & ('start' | 'smart' | 'business')> = {
  FLOW_START: 'start',
  FLOW_SMART: 'smart',
  FLOW_BUSINESS: 'business',
};

export function PricingSection(_props: PricingSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="planos"
      className="relative border-t border-white/[0.06] bg-[#030305] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      {/* Atmosfera radial laranja centralizada atrás do plano Smart */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[640px] w-[860px] -translate-x-1/2 -translate-y-1/2 section-orange-bloom blur-3xl opacity-85"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-orange-400">
            Planos por assinatura
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-tight tracking-tight text-white">
            Comece com uma estrutura profissional.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300">
            Escolha seu plano sem taxa adicional de desenvolvimento ou implantação.
          </p>
        </div>

        <div className="mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PLANS_LIST.map((plan, idx) => {
            const isRecommended = Boolean(plan.recommended);

            return (
              <motion.article
                key={plan.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 22 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative flex flex-col justify-between rounded-3xl p-7 sm:p-9 transition-all duration-200 hover:-translate-y-1.5 ${
                  isRecommended
                    ? 'lg:-translate-y-4 border border-orange-400/75 bg-gradient-to-b from-[#1C140F] via-[#0F0E14] to-[#08080D] shadow-[0_32px_90px_rgba(0,0,0,0.9),0_0_70px_rgba(249,115,22,0.24),inset_0_1px_0_rgba(255,255,255,0.2)]'
                    : 'border border-white/[0.11] bg-[#0A0A10]/95 shadow-[0_24px_70px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-white/25'
                }`}
              >
                {isRecommended && (
                  <>
                    <div
                      aria-hidden="true"
                      className="featured-border-glow pointer-events-none absolute -inset-px rounded-3xl border border-orange-400/55"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent"
                    />
                  </>
                )}

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-zinc-200">
                      {plan.name}
                    </h3>
                    {plan.badge && (
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-orange-400 whitespace-nowrap">
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex items-baseline gap-1.5 tabular-nums">
                    <span className="text-4xl sm:text-[2.85rem] font-extrabold tracking-tight text-white">
                      {plan.formattedPrice}
                    </span>
                    <span className="text-sm font-medium text-zinc-400">/mês</span>
                  </div>

                  <p className="mt-3 text-base font-medium text-zinc-300">{plan.headline}</p>

                  <div className="my-7 h-px w-full bg-white/[0.08]" />

                  <ul className="space-y-3.5 text-sm font-medium text-zinc-200">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full shrink-0 ${
                            isRecommended
                              ? 'bg-orange-500/20 text-orange-400'
                              : 'bg-white/[0.06] text-orange-400'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 pt-2">
                  <a
                    href={getWhatsAppUrl(PLAN_WHATSAPP_KEY[plan.id])}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Contratar ${plan.name} pelo WhatsApp`}
                    onClick={() =>
                      trackWhatsappClick(PLAN_WHATSAPP_KEY[plan.id], 'pricing')
                    }
                    className={`group/btn flex min-h-[52px] w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-bold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 cursor-pointer ${
                      isRecommended
                        ? 'btn-premium-orange text-zinc-950 hover:-translate-y-0.5'
                        : 'btn-premium-glass border border-white/15 text-white hover:border-orange-400/50'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover/btn:translate-x-0.5" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Observações contratuais acessíveis */}
        <div
          role="note"
          aria-label="Condições operacionais dos planos"
          className="mt-10 mx-auto max-w-4xl rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 sm:p-5 text-xs sm:text-sm leading-relaxed text-zinc-400 flex items-start gap-3"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
          <p>
            <strong className="font-semibold text-zinc-200">Transparência comercial:</strong> o
            agente de IA e o acesso ao Flow Genius CRM seguem os limites operacionais do plano,
            eventuais tarifas externas de mensageria e escopo contratado, confirmados antes da
            ativação.
          </p>
        </div>
      </div>
    </section>
  );
}
