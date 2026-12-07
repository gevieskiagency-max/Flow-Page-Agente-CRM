import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { getWhatsAppUrl } from '../lib/whatsapp';
import { trackWhatsappClick } from '../lib/tracking';

interface NavbarProps {
  onSelectCta?: () => void;
}

const NAV_LINKS = [
  { href: '#solucao', label: 'Solução' },
  { href: '#planos', label: 'Planos' },
  { href: '#crm', label: 'CRM' },
  { href: '#duvidas', label: 'Dúvidas' },
];

export function Navbar(_props: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3 transition-all duration-200">
      <div
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 rounded-2xl px-4 sm:px-6 transition-all duration-200 ${
          scrolled
            ? 'border border-white/[0.11] bg-[#07070B]/88 backdrop-blur-2xl shadow-[0_16px_45px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.08)]'
            : 'border border-white/[0.06] bg-[#07070B]/55 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]'
        }`}
      >
        {/* Zona 1: Brand à esquerda */}
        <a
          href="#topo"
          className="flex items-center whitespace-nowrap shrink-0 rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500"
          aria-label="Flow Genius — Início"
        >
          <BrandLogo className="text-base sm:text-lg" />
        </a>

        {/* Zona 2: Menu central minimalista */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-[13px] font-medium tracking-wide text-zinc-400"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: CTA destacado à direita */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getWhatsAppUrl('header')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conhecer planos pelo WhatsApp"
            onClick={() => trackWhatsappClick('general', 'header')}
            className="hidden sm:inline-flex items-center justify-center gap-1.5 rounded-xl btn-premium-orange px-4 py-2 text-xs font-bold tracking-wide text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Escolher plano</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-zinc-200 hover:bg-white/[0.08] focus-visible:outline-2 focus-visible:outline-orange-500 cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden mx-auto mt-2 max-w-6xl rounded-2xl border border-white/[0.1] bg-[#08080D]/98 backdrop-blur-2xl p-4 shadow-2xl"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-zinc-200 hover:bg-white/[0.05] hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={getWhatsAppUrl('header')}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Conhecer planos pelo WhatsApp"
              onClick={() => {
                setMobileOpen(false);
                trackWhatsappClick('general', 'header');
              }}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-xl btn-premium-orange px-4 py-2.5 text-sm font-bold text-zinc-950 cursor-pointer"
            >
              Escolher plano
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
