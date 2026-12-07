import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import {
  Activity,
  ArrowRight,
  Bot,
  Calendar,
  CheckCircle2,
  Inbox,
  Kanban,
  Lock,
  MessageSquareText,
  Radar,
  Users,
} from 'lucide-react';
import { INTEGRATIONS_CONFIG } from '../config/integrations';
import { CRM_NAV_SECTIONS } from '../data/content';
import { PlanId } from '../config/plans';
import { getWhatsAppUrl } from '../lib/whatsapp';
import { trackWhatsappClick } from '../lib/tracking';

interface CrmSectionProps {
  onSelectBusiness?: (planId: PlanId) => void;
}

const AVATAR_CONSULTANT = '/src/assets/images/avatar_consultant_1796657480476.jpg';
const AVATAR_CLIENT = '/src/assets/images/avatar_client_1796657481432.jpg';

export function CrmSection(_props: CrmSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const frameY = useTransform(scrollYProgress, [0, 1], [20, -20]);

  return (
    <section
      id="crm"
      ref={sectionRef}
      className="relative border-t border-white/[0.06] bg-[#040407] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      {/* Grande aura laranja de palco atrás do laptop/painel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 h-[660px] w-[1180px] -translate-x-1/2 hero-volumetric-glow blur-3xl opacity-85"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-orange-400">
            Flow Genius CRM
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-tight tracking-tight text-white">
            Seu comercial precisa parar de operar no improviso.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-zinc-300">
            Centralize atendimentos, acompanhe negociações e organize suas oportunidades em uma
            plataforma visual, moderna e prática.
          </p>
        </div>

        {/* Palco 3D em perspectiva do CRM */}
        <div className="relative mt-14 lg:mt-16 stage-3d">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-12 left-1/2 h-44 w-[90%] -translate-x-1/2 stage-floor-glow blur-2xl"
          />

          <motion.div
            style={prefersReducedMotion ? undefined : { y: frameY }}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 28 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* 3 Selos flutuantes (desktop) */}
            <div className="hidden lg:block pointer-events-none">
              <div className="animate-float-smooth absolute -top-5 -left-3 z-30 rounded-xl border border-orange-400/45 bg-[#0D0C12]/95 px-4 py-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
                <span className="text-xs font-semibold tracking-wide text-orange-300">
                  Atendimento centralizado
                </span>
              </div>

              <div className="animate-float-alt absolute -top-5 right-8 z-30 rounded-xl border border-orange-400/45 bg-[#0D0C12]/95 px-4 py-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
                <span className="text-xs font-semibold tracking-wide text-orange-300">
                  Pipeline comercial
                </span>
              </div>

              <div className="animate-float-smooth absolute -bottom-5 right-14 z-30 rounded-xl border border-orange-400/45 bg-[#0D0C12]/95 px-4 py-2.5 shadow-[0_18px_45px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
                <span className="text-xs font-semibold tracking-wide text-orange-300">
                  Gestão de contatos
                </span>
              </div>
            </div>

            {/* Chassis de Laptop/Painel Studio em perspectiva 3D */}
            <div className="crm-stage-tilt relative rounded-3xl border border-orange-400/40 bg-[#0A0A10] p-2 shadow-[0_40px_120px_rgba(0,0,0,0.95),0_0_80px_rgba(249,115,22,0.18),inset_0_1px_0_rgba(255,255,255,0.2)] overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-orange-300 to-transparent"
              />

              <div className="rounded-[20px] border border-white/[0.07] bg-[#07070B] overflow-hidden">
                {/* Barra superior do navegador / sistema */}
                <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#101017] px-5 py-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-black/40 px-3 py-1 text-[11px] text-zinc-400">
                    <Lock className="h-3 w-3 text-orange-400" />
                    <span>crm.flowgenius.com.br</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img
                      src={AVATAR_CONSULTANT}
                      alt="Usuário da operação"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-6 w-6 rounded-full object-cover border border-orange-400/45"
                    />
                  </div>
                </div>

                {INTEGRATIONS_CONFIG.crmScreenshotUrl ? (
                  <img
                    src={INTEGRATIONS_CONFIG.crmScreenshotUrl}
                    alt="Captura real do Flow Genius CRM"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-auto object-cover"
                  />
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Sidebar real do sistema */}
                    <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-white/[0.08] bg-[#09090E] p-4 sm:p-5">
                      <div className="space-y-4">
                        {CRM_NAV_SECTIONS.map((section) => (
                          <div key={section.group}>
                            <p className="text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                              {section.group}
                            </p>
                            <div className="mt-1.5 flex flex-wrap lg:flex-col gap-1">
                              {section.items.map((item) => {
                                const active =
                                  item === 'Inbox' || item === 'Funis' || item === 'Contatos';
                                return (
                                  <span
                                    key={item}
                                    className={`rounded-md px-2.5 py-1 text-xs ${
                                      active
                                        ? 'border border-orange-500/30 bg-orange-500/12 font-semibold text-orange-300'
                                        : 'text-zinc-400'
                                    }`}
                                  >
                                    {item}
                                  </span>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </aside>

                    {/* Área operacional viva e humanizada */}
                    <div className="lg:col-span-9 p-5 sm:p-6 bg-[#0B0B11]">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Coluna Inbox */}
                        <div className="rounded-2xl border border-white/[0.08] bg-[#08080D] p-4">
                          <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                              <Inbox className="h-3.5 w-3.5 text-orange-400" />
                              Inbox
                            </span>
                            <span className="text-[10px] text-zinc-500">WhatsApp</span>
                          </div>
                          <div className="mt-3 space-y-2.5">
                            {[
                              {
                                name: 'Camila Ferreira',
                                msg: 'Aguardando retorno comercial',
                                avatar: AVATAR_CLIENT,
                              },
                              {
                                name: 'Rafael Mendes',
                                msg: 'Qualificação concluída pela IA',
                                avatar: AVATAR_CONSULTANT,
                              },
                              {
                                name: 'Contato Landing Page',
                                msg: 'Formulário enviado agora',
                                avatar: AVATAR_CLIENT,
                              },
                            ].map((row) => (
                              <div
                                key={row.name}
                                className="flex items-center gap-2.5 rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5"
                              >
                                <img
                                  src={row.avatar}
                                  alt={row.name}
                                  referrerPolicy="no-referrer"
                                  loading="lazy"
                                  className="h-7 w-7 rounded-full object-cover shrink-0 border border-white/15"
                                />
                                <div className="min-w-0">
                                  <p className="text-[11px] font-semibold text-white truncate">
                                    {row.name}
                                  </p>
                                  <p className="text-[10px] text-zinc-400 truncate">{row.msg}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Coluna Pipeline Comercial */}
                        <div className="rounded-2xl border border-orange-500/30 bg-[#08080D] p-4">
                          <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                              <Kanban className="h-3.5 w-3.5 text-orange-400" />
                              Pipeline
                            </span>
                            <span className="text-[10px] text-orange-400">Funis</span>
                          </div>
                          <div className="mt-3 space-y-2.5">
                            {[
                              {
                                stage: 'Novo contato',
                                detail: 'Origem: Página de vendas',
                              },
                              {
                                stage: 'Em atendimento',
                                detail: 'Histórico centralizado no Inbox',
                              },
                              {
                                stage: 'Proposta enviada',
                                detail: 'Acompanhamento de tarefa ativa',
                              },
                            ].map((card) => (
                              <div
                                key={card.stage}
                                className="rounded-xl border border-white/[0.07] bg-white/[0.025] p-3"
                              >
                                <p className="text-[11px] font-semibold text-white">
                                  {card.stage}
                                </p>
                                <p className="mt-0.5 text-[10px] text-zinc-400">{card.detail}</p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Coluna Gestão e Tarefas */}
                        <div className="rounded-2xl border border-white/[0.08] bg-[#08080D] p-4 space-y-2.5">
                          <div className="flex items-center justify-between pb-3 border-b border-white/[0.07]">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                              <Activity className="h-3.5 w-3.5 text-orange-400" />
                              Operação
                            </span>
                            <span className="text-[10px] text-zinc-500">Organização</span>
                          </div>
                          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 flex items-center gap-2 text-[11px] text-zinc-200">
                            <Users className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                            <span>Contatos com histórico completo</span>
                          </div>
                          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 flex items-center gap-2 text-[11px] text-zinc-200">
                            <Calendar className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                            <span>Agenda e tarefas da equipe</span>
                          </div>
                          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 flex items-center gap-2 text-[11px] text-zinc-200">
                            <MessageSquareText className="h-3.5 w-3.5 text-orange-400 shrink-0" />
                            <span>Respostas rápidas e follow-ups</span>
                          </div>
                          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 flex items-center gap-2 text-[11px] text-zinc-400">
                            <Bot className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                            <Radar className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                            <CheckCircle2 className="h-3.5 w-3.5 text-zinc-500 shrink-0" />
                            <span className="truncate">Painel de desempenho</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Base metálica discreta simulando laptop studio */}
            <div
              aria-hidden="true"
              className="mx-auto hidden sm:block h-2.5 w-[72%] rounded-b-2xl border-x border-b border-white/15 bg-gradient-to-b from-zinc-700/40 to-zinc-900/70"
            />

            {/* Selos flutuantes no Mobile */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2 lg:hidden">
              {['Atendimento centralizado', 'Pipeline comercial', 'Gestão de contatos'].map(
                (label) => (
                  <span
                    key={label}
                    className="rounded-xl border border-orange-500/35 bg-[#0D0C12] px-3 py-1.5 text-[11px] font-semibold text-orange-300"
                  >
                    {label}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>

        <div className="mt-14 text-center">
          <a
            href={getWhatsAppUrl('crm')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conhecer o Flow Business e Flow Genius CRM pelo WhatsApp"
            onClick={() => trackWhatsappClick('business', 'crm')}
            className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-xl btn-premium-orange px-8 py-3.5 text-sm font-bold tracking-wide text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>CONHECER FLOW BUSINESS</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
