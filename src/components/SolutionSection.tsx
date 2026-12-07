import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Bot,
  Calendar,
  CheckCheck,
  Inbox,
  Kanban,
  LayoutTemplate,
  MonitorCheck,
  Users,
} from 'lucide-react';
import { INTEGRATIONS_CONFIG } from '../config/integrations';

const FORMA_ARCH_HERO = '/src/assets/images/forma_arch_hero_1796658251697.jpg';
const AVATAR_CONSULTANT = '/src/assets/images/avatar_consultant_1796657480476.jpg';
const AVATAR_CLIENT = '/src/assets/images/avatar_client_1796657481432.jpg';

const DEMO_CONVERSATION = [
  {
    sender: 'lead',
    time: '14:12',
    text: 'Boa tarde! Vocês atendem empresas de serviços?',
  },
  {
    sender: 'ai',
    time: '14:12',
    text: 'Boa tarde! Sim, atendemos empresas de serviços. Você busca uma nova página ou atendimento automatizado?',
  },
  {
    sender: 'lead',
    time: '14:13',
    text: 'Os dois, e quero organizar os contatos.',
  },
  {
    sender: 'ai',
    time: '14:13',
    text: 'Anotado! Já deixei seu resumo pronto para nosso consultor falar com você.',
  },
];

export function SolutionSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="solucao"
      className="relative border-t border-white/[0.06] bg-[#040407] py-20 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[620px] w-[1040px] -translate-x-1/2 -translate-y-1/2 section-orange-bloom blur-3xl opacity-80"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-orange-400">
            Estrutura conectada
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-tight tracking-tight text-white">
            Uma estrutura pensada para gerar resultado.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-300">
            Presença digital, atendimento e organização comercial em uma experiência conectada.
          </p>
        </div>

        {/* Bento Grid Assimétrico */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* BLOCO 1 (Card maior horizontal — Landing Page Profissional com Notebook Iluminado) */}
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 22 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="group relative lg:col-span-12 overflow-hidden rounded-3xl border border-white/[0.11] bg-gradient-to-br from-[#0E0B0A] via-[#09090E] to-[#07070B] shadow-[0_28px_80px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 hover:border-orange-500/45"
          >
            {/* Luz laranja lateral atrás do notebook */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 top-1/2 h-[420px] w-[520px] -translate-y-1/2 rounded-full bg-orange-500/20 blur-3xl opacity-85 transition-opacity duration-300 group-hover:opacity-100"
            />

            <div className="relative grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-4">
              {/* Coluna Esquerda: Texto editorial */}
              <div className="lg:col-span-5 p-7 sm:p-10 lg:pr-4 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
                    <LayoutTemplate className="h-4 w-4" />
                    <span>01 · Landing Page Profissional</span>
                  </div>
                  <h3 className="mt-4 text-2xl sm:text-3xl lg:text-[2rem] font-bold leading-tight text-white">
                    Landing Page Profissional
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-zinc-300">
                    Mostre sua oferta com mais clareza e gere mais contato.
                  </p>
                </div>

                {/* Card Flutuante "PÁGINA NO AR" posicionado em harmonia no desktop/mobile sem tampar a tela do notebook */}
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-7 rounded-2xl border border-orange-400/30 bg-[#14141B]/85 backdrop-blur-xl p-4 sm:p-5 shadow-[0_18px_45px_rgba(0,0,0,0.65),0_0_32px_rgba(249,115,22,0.1),inset_0_1px_0_rgba(255,255,255,0.12)]"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-500/15 border border-orange-400/30 text-orange-400 shrink-0">
                      <MonitorCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-orange-300">
                      PÁGINA NO AR
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-zinc-200">
                    Uma apresentação profissional para destacar sua oferta e facilitar o contato com
                    seus clientes.
                  </p>
                </motion.div>

                <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-zinc-400">
                  <span>Oferta objetiva</span>
                  <span aria-hidden="true" className="text-orange-500">
                    ·
                  </span>
                  <span>Responsiva no celular</span>
                  <span aria-hidden="true" className="text-orange-500">
                    ·
                  </span>
                  <span>Captação direta</span>
                </div>
              </div>

              {/* Coluna Direita: Notebook realista com Landing Page iluminada "FORMA — Arquitetura & Interiores" */}
              <div className="lg:col-span-7 relative px-5 pb-8 pt-2 sm:px-8 lg:py-9 lg:pr-10">
                {/* Superfície de mesa escura premium com reflexo laranja */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 bottom-4 h-16 rounded-full bg-orange-500/20 blur-2xl"
                />

                <div className="relative mx-auto max-w-[640px] lg:[transform:perspective(1400px)_rotateY(-7deg)_rotateX(3deg)] transition-transform duration-500 group-hover:lg:[transform:perspective(1400px)_rotateY(-4deg)_rotateX(2deg)]">
                  {/* Tampa / Tela do Notebook */}
                  <div className="relative rounded-t-2xl border border-white/20 bg-[#121218] p-2 sm:p-2.5 shadow-[0_30px_90px_rgba(0,0,0,0.92),0_0_55px_rgba(249,115,22,0.18),inset_0_1px_0_rgba(255,255,255,0.22)]">
                    {/* Webcam discreta */}
                    <div
                      aria-hidden="true"
                      className="mx-auto mb-1.5 h-1.5 w-1.5 rounded-full bg-zinc-700"
                    />

                    {/* Área luminosa real da tela */}
                    <div className="relative min-h-[225px] sm:min-h-0 sm:aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/10 bg-[#0B0A09]">
                      {/* Fotografia arquitetônica de alto padrão */}
                      <img
                        src={FORMA_ARCH_HERO}
                        alt="Demonstração fictícia de Landing Page para FORMA Arquitetura e Interiores"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />

                      {/* Scrim editorial para contraste nítido da interface */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-r from-[#0A0908]/92 via-[#0A0908]/62 to-[#0A0908]/20"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/85 via-transparent to-[#0A0908]/55"
                      />

                      {/* Reflexo vítreo sutil sobre o display */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-white/[0.09]"
                      />

                      {/* Interface editorial demonstrativa dentro da tela */}
                      <div className="absolute inset-0 flex flex-col justify-between p-3.5 sm:p-6">
                        {/* Header elegante da marca demonstrativa */}
                        <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-2.5">
                          <div className="min-w-0">
                            <span className="block font-serif text-xs sm:text-sm font-bold tracking-[0.22em] text-white">
                              FORMA
                            </span>
                            <span className="hidden sm:block text-[9px] tracking-[0.14em] uppercase text-amber-200/80">
                              Arquitetura &amp; Interiores
                            </span>
                          </div>
                          <div className="flex items-center gap-3 sm:gap-5 text-[9px] sm:text-[11px] font-medium text-zinc-200">
                            <span>Projetos</span>
                            <span>Estúdio</span>
                            <span className="rounded border border-white/25 bg-white/10 px-2 py-0.5 text-white">
                              Contato
                            </span>
                          </div>
                        </div>

                        {/* Conteúdo principal da tela */}
                        <div className="max-w-[78%] sm:max-w-[66%]">
                          <p className="text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-300">
                            Arquitetura contemporânea
                          </p>
                          <p className="mt-1 sm:mt-2 text-sm sm:text-xl md:text-2xl font-bold leading-[1.15] text-white drop-shadow">
                            Espaços que transformam a forma de viver.
                          </p>
                          <p className="mt-1 sm:mt-2 hidden sm:block text-[11px] leading-relaxed text-zinc-200/90">
                            Projetos residenciais e corporativos com traço atemporal, luz natural e
                            precisão construtiva.
                          </p>
                          <div className="mt-2.5 sm:mt-4 inline-flex items-center gap-1.5 rounded-md bg-gradient-to-r from-amber-300 to-orange-400 px-3 py-1.5 sm:px-4 sm:py-2 text-[9px] sm:text-[11px] font-bold tracking-wider text-zinc-950 shadow-lg">
                            <span>CONHEÇA NOSSOS PROJETOS</span>
                            <ArrowRight className="h-3 w-3 shrink-0" />
                          </div>
                        </div>

                        {/* Rodapé discreto indicando demonstração de design */}
                        <div className="flex items-center justify-between text-[8px] sm:text-[9px] text-zinc-300/75">
                          <span>Demonstração ilustrativa de layout</span>
                          <span className="hidden sm:inline">Atendimento via WhatsApp</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Base metálica / teclado em perspectiva realista do notebook */}
                  <div className="relative mx-auto h-3.5 sm:h-4 w-[106%] -ml-[3%] rounded-b-xl border-x border-b border-white/20 bg-gradient-to-b from-zinc-600/60 via-zinc-800 to-zinc-950 shadow-[0_20px_50px_rgba(0,0,0,0.95)]">
                    <div
                      aria-hidden="true"
                      className="mx-auto h-1 w-16 rounded-b-md bg-zinc-400/35"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.article>

          {/* BLOCO 2 (Card secundário esquerda — 5 cols) — AGENTE DE IA */}
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 22 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group relative lg:col-span-5 overflow-hidden rounded-3xl border border-white/[0.11] bg-gradient-to-b from-[#110E0D] to-[#08080C] p-6 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/45 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
                <Bot className="h-4 w-4" />
                <span>02 · Agente de IA</span>
              </div>
              <h3 className="mt-4 text-2xl font-bold leading-tight text-white">
                Agente de IA para WhatsApp
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-zinc-300">
                Atenda mais rápido, mesmo quando você está ocupado.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-white/14 bg-[#07070A] p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-2.5">
                <div className="flex items-center gap-2.5">
                  <img
                    src={AVATAR_CONSULTANT}
                    alt="Consultor responsável"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-7 w-7 rounded-full object-cover border border-orange-400/40"
                  />
                  <div>
                    <p className="text-xs font-semibold text-white">Atendimento Inicial</p>
                    <p className="text-[10px] text-zinc-400">Exemplo de fluxo no WhatsApp</p>
                  </div>
                </div>
              </div>

              <div className="mt-3 space-y-2 text-[11px] leading-snug">
                {DEMO_CONVERSATION.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                    whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.38,
                      delay: prefersReducedMotion ? 0 : 0.12 + idx * 0.16,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={
                      msg.sender === 'lead'
                        ? 'ml-auto max-w-[88%] rounded-xl rounded-tr-sm border border-white/10 bg-[#171820] px-3 py-2 text-zinc-200'
                        : 'mr-auto max-w-[92%] rounded-xl rounded-tl-sm border border-orange-500/30 bg-orange-500/[0.1] px-3 py-2 text-zinc-100'
                    }
                  >
                    <p>{msg.text}</p>
                    <span className="mt-1 flex items-center justify-end gap-1 text-[9px] text-zinc-400">
                      {msg.time}
                      {msg.sender === 'lead' && (
                        <CheckCheck className="h-3 w-3 text-orange-400" />
                      )}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.article>

          {/* BLOCO 3 (Card secundário direita — 7 cols) — FLOW GENIUS CRM */}
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 22 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="group relative lg:col-span-7 overflow-hidden rounded-3xl border border-orange-500/35 bg-gradient-to-b from-[#16100D] via-[#0B0B11] to-[#08080C] p-6 sm:p-8 shadow-[0_28px_80px_rgba(0,0,0,0.75),0_0_55px_rgba(249,115,22,0.12),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/60 flex flex-col justify-between"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl"
            />

            <div className="relative">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-orange-400">
                <Kanban className="h-4 w-4" />
                <span>03 · Flow Genius CRM</span>
              </div>
              <h3 className="mt-4 text-2xl font-bold leading-tight text-white">
                Flow Genius CRM
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-zinc-300">
                Organize contatos, negociações e oportunidades em um só lugar.
              </p>
            </div>

            <div className="relative mt-6 rounded-2xl border border-white/14 bg-[#07070B]/95 p-4 shadow-2xl">
              {INTEGRATIONS_CONFIG.crmScreenshotUrl ? (
                <img
                  src={INTEGRATIONS_CONFIG.crmScreenshotUrl}
                  alt="Painel Flow Genius CRM"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full rounded-xl object-cover"
                />
              ) : (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                    <span className="text-xs font-semibold text-white">
                      Ambiente comercial integrado
                    </span>
                    <div className="flex items-center gap-3 text-[11px] text-zinc-400">
                      <span className="inline-flex items-center gap-1 text-orange-400 font-medium">
                        <Inbox className="h-3 w-3" />
                        Inbox
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        Contatos
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        Agenda
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      {
                        col: 'Entrada',
                        cards: [
                          { name: 'Marina Souza', tag: 'Landing Page', avatar: AVATAR_CLIENT },
                          { name: 'Contato WhatsApp', tag: 'Triagem IA', avatar: AVATAR_CONSULTANT },
                        ],
                      },
                      {
                        col: 'Qualificação',
                        cards: [
                          { name: 'Atendimento ativo', tag: 'Inbox CRM', avatar: AVATAR_CONSULTANT },
                          { name: 'Dúvidas respondidas', tag: 'Histórico', avatar: AVATAR_CLIENT },
                        ],
                      },
                      {
                        col: 'Negociação',
                        cards: [
                          { name: 'Proposta enviada', tag: 'Pipeline', avatar: AVATAR_CLIENT },
                          { name: 'Tarefa de retorno', tag: 'Agenda', avatar: AVATAR_CONSULTANT },
                        ],
                      },
                    ].map((stage) => (
                      <div
                        key={stage.col}
                        className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3"
                      >
                        <p className="text-[11px] font-semibold text-zinc-200 pb-2 border-b border-white/[0.06]">
                          {stage.col}
                        </p>
                        <div className="mt-2.5 space-y-2">
                          {stage.cards.map((card) => (
                            <div
                              key={card.name}
                              className="flex items-center gap-2 rounded-lg border border-white/[0.07] bg-[#0D0D14] p-2"
                            >
                              <img
                                src={card.avatar}
                                alt={card.name}
                                referrerPolicy="no-referrer"
                                loading="lazy"
                                className="h-6 w-6 rounded-full object-cover shrink-0 border border-white/15"
                              />
                              <div className="min-w-0">
                                <p className="text-[11px] font-medium text-white truncate">
                                  {card.name}
                                </p>
                                <p className="text-[9px] text-orange-400 truncate">{card.tag}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
