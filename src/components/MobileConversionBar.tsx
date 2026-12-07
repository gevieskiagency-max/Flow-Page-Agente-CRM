import { ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '../lib/whatsapp';
import { trackWhatsappClick } from '../lib/tracking';

interface MobileConversionBarProps {
  onChoosePlan?: () => void;
}

export function MobileConversionBar(_props: MobileConversionBarProps) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 md:hidden border-t border-white/10 bg-[#08080C]/95 backdrop-blur-xl px-4 py-2.5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-zinc-400 truncate">Planos a partir de</p>
          <p className="font-mono text-sm font-bold text-white tabular-nums">R$ 297/mês</p>
        </div>
        <a
          href={getWhatsAppUrl('floating')}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Falar com a Flow Genius pelo WhatsApp"
          onClick={() => trackWhatsappClick('general', 'floating')}
          className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-bold tracking-wide text-zinc-950 hover:bg-orange-400 whitespace-nowrap cursor-pointer"
        >
          <span>Escolher plano</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
