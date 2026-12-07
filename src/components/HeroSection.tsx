import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Bot,
  Calendar,
  CheckCheck,
  Inbox,
  Kanban,
  LayoutTemplate,
  Lock,
  Mic,
  Paperclip,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { INTEGRATIONS_CONFIG } from '../config/integrations';
import { PlanId } from '../config/plans';
import { getWhatsAppUrl } from '../lib/whatsapp';
import { trackWhatsappClick } from '../lib/tracking';

interface HeroSectionProps {
  onPrimaryCta?: (planId?: PlanId) => void;
  onSecondaryCta: () => void;
}

type MobilePreviewTab = 'landing' | 'whatsapp' | 'crm';

// Asset fotográfico cinematográfico da Hero (pode ser substituído por ativo oficial aprovado)
const HERO_OFFICE_BG = '/src/assets/images/hero_office_cinema_1796658250564.jpg';
const HERO_LP_IMAGE = '/src/assets/images/hero_lp_preview_1796657479491.jpg';
const AVATAR_CONSULTANT = '/src/assets/images/avatar_consultant_1796657480476.jpg';
const AVATAR_CLIENT = '/src/assets/images/avatar_client_1796657481432.jpg';

export function HeroSection({ onSecondaryCta }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mobileTab, setMobileTab] = useState<MobilePreviewTab>('landing');

  const fadeUp = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-[#030305] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-32"
    >
      {/* CAMADA 1: Fundo preto profundo (#030305 na section) */}

      {/* CAMADA 2: Imagem fotográfica cinematográfica integrada com fade suave */}
      <motion.div
        aria-hidden="true"
        initial={prefersReducedMotion ? undefined : { opacity: 0 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1 }}
        transition={{ duration: 1.1, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-x-0 top-0 h-[620px] sm:h-[720px] lg:h-[780px] overflow-hidden"
      >
        <img
          src={HERO_OFFICE_BG}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[center_40%] sm:object-center opacity-55"
        />
      </motion.div>

      {/* CAMADA 3: Overlay escuro (75%-85%) e vinheta para contraste e fusão */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[640px] sm:h-[740px] lg:h-[800px]"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 50% 34%, rgba(3, 3, 5, 0.64) 0%, rgba(3, 3, 5, 0.84) 62%, #030305 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#030305]/90 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#030305] via-[#030305]/85 to-transparent"
      />

      {/* CAMADA 4: Radial glow laranja pulsando de forma quase imperceptível */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 mx-auto h-[680px] max-w-[1280px] hero-volumetric-glow blur-3xl animate-arc-pulse"
      />

      {/* CAMADA 5: Arcos luminosos sutis emoldurando o palco sem cruzar o texto */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 620"
        fill="none"
        className="pointer-events-none absolute top-[260px] sm:top-[290px] lg:top-[305px] left-1/2 w-[1420px] max-w-none -translate-x-1/2 opacity-85"
      >
        <defs>
          <linearGradient id="heroHorizonArc" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#EA580C" stopOpacity="0" />
            <stop offset="18%" stopColor="#F97316" stopOpacity="0.45" />
            <stop offset="50%" stopColor="#FED7AA" stopOpacity="0.92" />
            <stop offset="82%" stopColor="#F97316" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroHorizonArcSoft" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#EA580C" stopOpacity="0" />
            <stop offset="28%" stopColor="#FB923C" stopOpacity="0.22" />
            <stop offset="50%" stopColor="#FDBA74" stopOpacity="0.45" />
            <stop offset="72%" stopColor="#FB923C" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="heroArcBloom" cx="50%" cy="32%" r="50%">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0.3" />
            <stop offset="55%" stopColor="#EA580C" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#030305" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="720" cy="220" rx="580" ry="180" fill="url(#heroArcBloom)" />
        <path
          d="M 80 340 C 310 75, 1130 75, 1360 340"
          stroke="url(#heroHorizonArc)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 25 380 C 275 40, 1165 40, 1415 380"
          stroke="url(#heroHorizonArcSoft)"
          strokeWidth="1.1"
          strokeLinecap="round"
        />
      </svg>

      {/* CAMADA 6: Conteúdo Principal da Hero */}
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-[780px] text-center">
          <motion.p
            {...fadeUp(0)}
            className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-orange-300"
          >
            O futuro do seu negócio começa aqui
          </motion.p>

          <motion.h1
            {...fadeUp(0.06)}
            className="mt-4 text-[clamp(2.15rem,4.9vw,3.95rem)] font-extrabold leading-[1.07] tracking-tight text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.85)]"
          >
            Sua empresa merece mais do que um site.{' '}
            <span className="block sm:inline bg-gradient-to-r from-orange-200 via-orange-400 to-amber-500 bg-clip-text text-transparent">
              Ela merece vender melhor.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.12)}
            className="mx-auto mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-zinc-200/90"
          >
            Tenha uma página profissional, atendimento com IA e um CRM para organizar suas
            oportunidades.
          </motion.p>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-5 font-mono text-sm font-semibold tracking-wide text-orange-300 tabular-nums"
          >
            A partir de R$ 297/mês
          </motion.p>

          <motion.div
            {...fadeUp(0.2)}
            className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5"
          >
            <a
              href={getWhatsAppUrl('hero')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Solicitar estrutura digital pelo WhatsApp"
              onClick={() => trackWhatsappClick('general', 'hero')}
              className="group inline-flex h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl btn-premium-orange px-7 text-sm font-bold tracking-wide text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 cursor-pointer"
            >
              <span>QUERO MINHA ESTRUTURA DIGITAL</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={onSecondaryCta}
              className="inline-flex h-[52px] w-full sm:w-auto items-center justify-center rounded-xl btn-premium-glass border border-white/18 px-7 text-sm font-semibold tracking-wide text-white backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-400/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 cursor-pointer"
            >
              EXPLORAR OS PLANOS
            </button>
          </motion.div>
        </div>

        {/* Seletor Mobile para navegar pelas 3 interfaces no palco */}
        <div className="mt-10 lg:hidden">
          <div
            role="tablist"
            aria-label="Selecionar interface em destaque"
            className="mx-auto grid max-w-sm grid-cols-3 gap-1 rounded-xl border border-white/12 bg-[#09090E]/90 p-1 backdrop-blur-xl"
          >
            {[
              { id: 'landing', label: 'Landing Page', icon: LayoutTemplate },
              { id: 'whatsapp', label: 'Agente IA', icon: Bot },
              { id: 'crm', label: 'CRM', icon: Kanban },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = mobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileTab(tab.id as MobilePreviewTab)}
                  className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'bg-orange-500 text-zinc-950' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* PALCO 3D CINEMATOGRÁFICO COM 3 MOCKUPS SOBREPOSTOS */}
        <motion.div
          {...(prefersReducedMotion
            ? {}
            : {
                initial: { opacity: 0, y: 34 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 0.75, delay: 0.28, ease: [0.16, 1, 0.3, 1] as const },
              })}
          className="relative mt-8 lg:mt-16 stage-3d"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 left-1/2 h-48 w-[88%] -translate-x-1/2 stage-floor-glow blur-2xl"
          />

          <div className="relative lg:h-[470px] flex items-center justify-center">
            {/* ASA ESQUERDA: Smartphone Agente de IA no WhatsApp */}
            <div
              className={`w-full max-w-[320px] mx-auto lg:mx-0 lg:w-[275px] lg:absolute lg:left-0 lg:bottom-4 lg:z-10 wing-left-3d animate-float-alt ${
                mobileTab === 'whatsapp' ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="rounded-[28px] border border-white/18 bg-[#09090D]/95 p-2 shadow-[0_32px_80px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl">
                <div className="rounded-[22px] border border-white/[0.06] bg-[#0B0C10] overflow-hidden">
                  <div className="flex items-center justify-between px-4 pt-2.5 pb-1.5 text-[10px] font-medium text-zinc-400">
                    <span>09:42</span>
                    <span className="h-3.5 w-16 rounded-full bg-black border border-white/[0.08]" />
                    <span>5G</span>
                  </div>

                  <div className="flex items-center gap-2.5 border-b border-white/[0.07] bg-[#101218] px-3.5 py-2.5">
                    <img
                      src={AVATAR_CONSULTANT}
                      alt="Especialista de atendimento"
                      referrerPolicy="no-referrer"
                      className="h-8 w-8 rounded-full object-cover border border-orange-400/40 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-white truncate">
                        Atendimento Digital
                      </p>
                      <p className="text-[10px] text-orange-400 truncate">
                        Agente IA · WhatsApp
                      </p>
                    </div>
                  </div>

                  <div className="p-3 space-y-2 text-[11px] leading-snug bg-gradient-to-b from-[#090A0E] to-[#07070A]">
                    <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm border border-white/10 bg-[#1B1D26] px-3 py-2 text-zinc-100">
                      <p>Olá! Vi a página da empresa e quero entender os serviços.</p>
                      <span className="mt-1 flex items-center justify-end gap-1 text-[9px] text-zinc-400">
                        09:41 <CheckCheck className="h-3 w-3 text-orange-400" />
                      </span>
                    </div>

                    <div className="mr-auto max-w-[90%] rounded-2xl rounded-tl-sm border border-orange-500/30 bg-orange-500/[0.11] px-3 py-2 text-zinc-100">
                      <p>
                        Olá! Posso adiantar as opções ideais para sua empresa. Qual demanda você
                        quer resolver primeiro?
                      </p>
                      <span className="mt-1 block text-[9px] text-orange-300/80">09:41</span>
                    </div>

                    <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm border border-white/10 bg-[#1B1D26] px-3 py-2 text-zinc-100">
                      <p>Quero atendimento ágil e organizar meus contatos.</p>
                      <span className="mt-1 flex items-center justify-end gap-1 text-[9px] text-zinc-400">
                        09:42 <CheckCheck className="h-3 w-3 text-orange-400" />
                      </span>
                    </div>

                    <div className="mr-auto max-w-[90%] rounded-2xl rounded-tl-sm border border-orange-500/30 bg-orange-500/[0.11] px-3 py-2 text-zinc-100">
                      <p>
                        Registrei seu interesse! Estou conectando você a um especialista agora.
                      </p>
                      <span className="mt-1 block text-[9px] text-orange-300/80">09:42</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] bg-[#0D0E13] px-3 py-2.5 text-zinc-500">
                    <Paperclip className="h-3.5 w-3.5 shrink-0" />
                    <span className="flex-1 rounded-full bg-white/[0.04] px-3 py-1 text-[10px] text-zinc-500">
                      Mensagem...
                    </span>
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-zinc-950">
                      <Mic className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CENTRO DOMINANTE: Browser Studio da Landing Page Profissional */}
            <div
              className={`w-full lg:w-[660px] lg:z-20 animate-float-smooth ${
                mobileTab === 'landing' ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="relative rounded-2xl border border-orange-400/50 bg-[#0A0A0F] p-1.5 shadow-[0_38px_120px_rgba(0,0,0,0.95),0_0_75px_rgba(249,115,22,0.22),inset_0_1px_0_rgba(255,255,255,0.22)]">
                <div className="flex items-center justify-between rounded-t-xl border-b border-white/[0.08] bg-[#111118] px-4 py-2.5">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-600" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md border border-white/[0.07] bg-black/40 px-3 py-1 text-[11px] text-zinc-400">
                    <Lock className="h-3 w-3 text-orange-400" />
                    <span>suaempresa.com.br</span>
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-orange-400">
                    Landing Page
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-b-xl bg-[#07070A]">
                  <div className="relative h-[240px] sm:h-[290px]">
                    <img
                      src={HERO_LP_IMAGE}
                      alt="Ambiente corporativo moderno representando presença digital profissional"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-r from-[#060608]/95 via-[#060608]/75 to-[#060608]/25"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#07070A] via-transparent to-black/35"
                    />

                    <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-7">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold tracking-tight text-white">SUA MARCA</span>
                        <div className="hidden sm:flex items-center gap-5 text-[11px] text-zinc-300">
                          <span>Serviços</span>
                          <span>Diferenciais</span>
                          <span className="rounded-md bg-white/10 px-2.5 py-1 text-white font-medium">
                            Contato
                          </span>
                        </div>
                      </div>

                      <div className="max-w-md">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-orange-400">
                          Apresentação comercial
                        </p>
                        <p className="mt-1.5 text-lg sm:text-2xl font-extrabold leading-tight text-white">
                          Autoridade imediata e proposta clara para o seu cliente.
                        </p>
                        <p className="mt-2 text-xs text-zinc-300 line-clamp-2">
                          Design sob medida, leitura fluida no celular e direcionamento rápido para
                          conversa comercial.
                        </p>
                        <div className="mt-4 flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-orange-400 to-orange-500 px-3.5 py-2 text-xs font-bold text-zinc-950 shadow-lg">
                            Solicitar atendimento
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                          <span className="inline-flex items-center rounded-lg border border-white/20 bg-black/40 backdrop-blur-md px-3 py-2 text-xs font-medium text-zinc-100">
                            Conhecer oferta
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 divide-x divide-white/[0.07] border-t border-white/[0.08] bg-[#0B0B10] px-4 py-3 text-[11px]">
                    <div className="pr-3">
                      <p className="font-semibold text-white">Design dedicado</p>
                      <p className="text-[10px] text-zinc-400 truncate">Foco em conversão</p>
                    </div>
                    <div className="px-3">
                      <p className="font-semibold text-white">Captação ativa</p>
                      <p className="text-[10px] text-zinc-400 truncate">Formulário e WhatsApp</p>
                    </div>
                    <div className="pl-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-semibold text-white">Infraestrutura</p>
                        <p className="text-[10px] text-zinc-400 truncate">SSL e hospedagem</p>
                      </div>
                      <ShieldCheck className="h-4 w-4 text-orange-400 shrink-0" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ASA DIREITA: Painel Flow Genius CRM */}
            <div
              className={`w-full max-w-[340px] mx-auto lg:mx-0 lg:w-[295px] lg:absolute lg:right-0 lg:bottom-5 lg:z-10 wing-right-3d animate-float-alt ${
                mobileTab === 'crm' ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="rounded-2xl border border-white/18 bg-[#0A0A10]/95 p-4 shadow-[0_32px_80px_rgba(0,0,0,0.92),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-2xl">
                {INTEGRATIONS_CONFIG.crmScreenshotUrl ? (
                  <div>
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                      <span className="text-xs font-semibold text-white">Flow Genius CRM</span>
                      <Kanban className="h-4 w-4 text-orange-400" />
                    </div>
                    <img
                      src={INTEGRATIONS_CONFIG.crmScreenshotUrl}
                      alt="Flow Genius CRM"
                      referrerPolicy="no-referrer"
                      className="mt-3 w-full rounded-lg object-cover"
                    />
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                      <div>
                        <p className="text-xs font-bold text-white">Flow Genius CRM</p>
                        <p className="text-[10px] text-zinc-400">Pipeline comercial</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <img
                          src={AVATAR_CONSULTANT}
                          alt="Responsável comercial"
                          referrerPolicy="no-referrer"
                          className="h-6 w-6 rounded-full object-cover border border-orange-400/40"
                        />
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-3 gap-1 text-[10px]">
                      <div className="flex items-center justify-center gap-1 rounded-md border border-orange-500/35 bg-orange-500/15 py-1.5 font-semibold text-orange-300">
                        <Kanban className="h-3 w-3" />
                        <span>Funis</span>
                      </div>
                      <div className="flex items-center justify-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] py-1.5 text-zinc-300">
                        <Inbox className="h-3 w-3 text-zinc-400" />
                        <span>Inbox</span>
                      </div>
                      <div className="flex items-center justify-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] py-1.5 text-zinc-300">
                        <Calendar className="h-3 w-3 text-zinc-400" />
                        <span>Agenda</span>
                      </div>
                    </div>

                    <div className="mt-3 space-y-2">
                      {[
                        {
                          stage: 'Novo contato',
                          person: 'Camila Ferreira',
                          origin: 'Origem: Landing Page',
                          avatar: AVATAR_CLIENT,
                        },
                        {
                          stage: 'Em qualificação',
                          person: 'Atendimento IA',
                          origin: 'Resumo enviado ao Inbox',
                          avatar: AVATAR_CONSULTANT,
                        },
                        {
                          stage: 'Proposta ativa',
                          person: 'Retorno agendado',
                          origin: 'Tarefa no pipeline',
                          avatar: AVATAR_CLIENT,
                        },
                      ].map((deal) => (
                        <div
                          key={deal.stage}
                          className="flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.025] p-2.5"
                        >
                          <img
                            src={deal.avatar}
                            alt={deal.person}
                            referrerPolicy="no-referrer"
                            className="h-7 w-7 rounded-full object-cover border border-white/15 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-1">
                              <span className="text-[11px] font-semibold text-white truncate">
                                {deal.person}
                              </span>
                              <span className="text-[9px] font-semibold text-orange-400 shrink-0">
                                {deal.stage}
                              </span>
                            </div>
                            <p className="text-[10px] text-zinc-400 truncate">{deal.origin}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-3 flex items-center justify-between rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2 text-[10px] text-zinc-400">
                      <span>Contatos e tarefas conectados</span>
                      <Send className="h-3 w-3 text-orange-400" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
