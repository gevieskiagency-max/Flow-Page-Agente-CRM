import { ArrowRight, MessageSquare } from 'lucide-react';
import { getWhatsAppUrl } from '../lib/whatsapp';
import { trackWhatsappClick } from '../lib/tracking';

interface FinalCtaSectionProps {
  onStartNow?: () => void;
  onTalkSpecialist?: () => void;
}

export function FinalCtaSection(_props: FinalCtaSectionProps) {
  return (
    <section
      id="contato"
      className="relative overflow-hidden border-t border-white/[0.06] bg-[#030305] pt-24 pb-20 sm:pt-28 sm:pb-24"
    >
      {/* Grande arco luminoso laranja estilo Cryptox */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 mx-auto h-[540px] max-w-[1180px] hero-volumetric-glow blur-3xl opacity-85"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 440"
        fill="none"
        className="pointer-events-none absolute top-0 left-1/2 w-[1140px] max-w-none -translate-x-1/2 opacity-90"
      >
        <defs>
          <linearGradient id="finalArcGlowStroke" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#EA580C" stopOpacity="0" />
            <stop offset="22%" stopColor="#F97316" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#FED7AA" stopOpacity="0.95" />
            <stop offset="78%" stopColor="#F97316" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#EA580C" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M 80 410 C 230 65, 970 65, 1120 410"
          stroke="url(#finalArcGlowStroke)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-orange-400">
          Próximo passo
        </p>
        <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-white">
          Seu próximo cliente pode estar procurando você agora.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-zinc-300">
          Tenha a estrutura certa para apresentar seu negócio, atender interessados e organizar suas
          oportunidades.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href={getWhatsAppUrl('final')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Começar contratação pelo WhatsApp"
            onClick={() => trackWhatsappClick('general', 'footer')}
            className="group inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl btn-premium-orange px-8 py-3.5 text-sm font-bold tracking-wide text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>QUERO COMEÇAR AGORA</span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
          </a>

          <a
            href={getWhatsAppUrl('specialist')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com um especialista pelo WhatsApp"
            onClick={() => trackWhatsappClick('general', 'footer')}
            className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl btn-premium-glass border border-white/15 px-7 py-3.5 text-sm font-semibold tracking-wide text-white backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-orange-400/50 cursor-pointer"
          >
            <MessageSquare className="h-4 w-4 text-orange-400 shrink-0" />
            <span>FALAR COM UM ESPECIALISTA</span>
          </a>
        </div>
      </div>
    </section>
  );
}
