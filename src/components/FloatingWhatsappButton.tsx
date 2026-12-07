import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../lib/whatsapp';
import { trackWhatsappClick } from '../lib/tracking';

export function FloatingWhatsappButton() {
  return (
    <a
      href={getWhatsAppUrl('floating')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp da Flow Genius"
      onClick={() => trackWhatsappClick('general', 'floating')}
      className="hidden md:inline-flex fixed bottom-6 right-6 z-40 h-13 items-center gap-2.5 rounded-2xl btn-premium-orange px-4 text-xs font-bold tracking-wide text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 cursor-pointer"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
