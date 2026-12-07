import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { COMPACT_FAQ_ITEMS } from '../data/content';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    COMPACT_FAQ_ITEMS[0]?.id ?? null
  );

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="relative bg-[#030305] pb-20 pt-2 sm:pb-24"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-orange-400">
            Dúvidas frequentes
          </p>
          <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Respostas diretas antes de contratar.
          </h2>
        </div>

        <div className="mt-8 space-y-2.5">
          {COMPACT_FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? 'border-orange-500/45 bg-[#0C0B10] shadow-[0_12px_35px_rgba(0,0,0,0.6)]'
                    : 'border-white/[0.08] bg-[#08080C] hover:border-white/18'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-3.5 text-left text-sm sm:text-base font-semibold text-white focus-visible:outline-2 focus-visible:outline-orange-500 rounded-2xl cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-orange-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="border-t border-white/[0.06] px-5 pt-3.5 pb-4 text-sm leading-relaxed text-zinc-300"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
