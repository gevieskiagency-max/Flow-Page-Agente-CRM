import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  X,
} from 'lucide-react';
import { PLANS_CONFIG, PLANS_LIST, PlanId } from '../config/plans';
import {
  buildWhatsappUrl,
  hasExternalForwardingConfigured,
  INTEGRATIONS_CONFIG,
} from '../config/integrations';
import { trackEvent } from '../lib/tracking';

interface ProposalModalProps {
  isOpen: boolean;
  initialPlanId: PlanId;
  onClose: () => void;
}

interface FormErrors {
  name?: string;
  company?: string;
  whatsapp?: string;
}

function formatBrazilPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function ProposalModal({
  isOpen,
  initialPlanId,
  onClose,
}: ProposalModalProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>(initialPlanId);
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<
    'idle' | 'sent' | 'pending_config' | 'error'
  >('idle');
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedPlanId(initialPlanId);
    setSubmitState('idle');
    setErrors({});
    setSubmitErrorMsg('');
    setCopied(false);
  }, [initialPlanId, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const plan = PLANS_CONFIG[selectedPlanId];
  const forwardingConfigured = hasExternalForwardingConfigured();

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Informe seu nome completo.';
    }
    if (company.trim().length < 2) {
      nextErrors.company = 'Informe o nome da sua empresa.';
    }
    const phoneDigits = whatsapp.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
      nextErrors.whatsapp = 'Informe um número de WhatsApp com DDD válido.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const summaryText = `Solicitação de proposta Flow Genius\nPlano: ${plan.name} (${plan.formattedPrice}/mês)\nNome: ${name.trim()}\nEmpresa: ${company.trim()}\nWhatsApp: ${whatsapp.trim()}`;
  const whatsappUrl = buildWhatsappUrl(summaryText);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (INTEGRATIONS_CONFIG.proposalEndpointUrl) {
      setSubmitting(true);
      setSubmitErrorMsg('');
      try {
        const res = await fetch(INTEGRATIONS_CONFIG.proposalEndpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            company: company.trim(),
            whatsapp: whatsapp.replace(/\D/g, ''),
            planId: plan.id,
            planName: plan.name,
            priceMonthly: plan.priceMonthly,
            source: 'landing_page',
          }),
        });
        if (!res.ok) {
          throw new Error('Não foi possível encaminhar a solicitação neste momento.');
        }
        trackEvent('generate_lead', {
          plan_id: plan.id,
          plan_name: plan.name,
          value: plan.priceMonthly,
          currency: 'BRL',
          source: 'proposal_endpoint',
        });
        setSubmitState('sent');
      } catch (err) {
        setSubmitState('error');
        setSubmitErrorMsg(
          err instanceof Error
            ? err.message
            : 'Erro ao encaminhar a solicitação. Tente novamente.'
        );
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (whatsappUrl) {
      setSubmitState('sent');
      return;
    }

    // Nenhuma integração real configurada ainda: exibe resumo validado com aviso honesto
    setSubmitState('pending_config');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="proposal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto"
    >
      <div className="relative w-full max-w-xl rounded-2xl border border-white/12 bg-[#0D0D13] p-6 sm:p-7 shadow-[0_32px_90px_rgba(0,0,0,0.85)] my-auto">
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-orange-400">
              Solicitação de proposta
            </p>
            <h2 id="proposal-modal-title" className="mt-1 text-xl font-bold text-white">
              Confirme os dados do seu plano
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:bg-white/[0.06] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Resumo do plano selecionado */}
        <div className="mt-5 rounded-xl border border-orange-500/30 bg-orange-500/[0.05] p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-sm font-bold text-white">{plan.name}</span>
            <span className="font-mono text-base font-bold text-orange-400 tabular-nums">
              {plan.formattedPrice}/mês
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-zinc-300">{plan.headline}</p>
          <p className="mt-2 text-[11px] text-zinc-400">
            Checkout direto pendente de configuração. Preencha os campos para validar o resumo da
            solicitação.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label htmlFor="proposal-plan" className="block text-xs font-semibold text-zinc-300">
              Plano escolhido
            </label>
            <select
              id="proposal-plan"
              value={selectedPlanId}
              onChange={(e) => {
                const nextId = e.target.value as PlanId;
                setSelectedPlanId(nextId);
                setSubmitState('idle');
                trackEvent('select_plan', {
                  plan_id: nextId,
                  plan_name: PLANS_CONFIG[nextId].name,
                  value: PLANS_CONFIG[nextId].priceMonthly,
                  currency: 'BRL',
                });
              }}
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#08080C] px-3.5 py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
            >
              {PLANS_LIST.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} — {item.formattedPrice}/mês
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="proposal-name" className="block text-xs font-semibold text-zinc-300">
              Nome
            </label>
            <input
              id="proposal-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Seu nome completo"
              className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#08080C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1 text-xs text-red-400">{errors.name}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="proposal-company"
                className="block text-xs font-semibold text-zinc-300"
              >
                Nome da empresa
              </label>
              <input
                id="proposal-company"
                type="text"
                value={company}
                onChange={(e) => {
                  setCompany(e.target.value);
                  if (errors.company) setErrors((prev) => ({ ...prev, company: undefined }));
                }}
                placeholder="Ex: Empresa Exemplo Ltda"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#08080C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
              />
              {errors.company && (
                <p className="mt-1 text-xs text-red-400">{errors.company}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="proposal-whatsapp"
                className="block text-xs font-semibold text-zinc-300"
              >
                WhatsApp
              </label>
              <input
                id="proposal-whatsapp"
                type="tel"
                inputMode="numeric"
                value={whatsapp}
                onChange={(e) => {
                  setWhatsapp(formatBrazilPhone(e.target.value));
                  if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                }}
                placeholder="(00) 00000-0000"
                className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#08080C] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none tabular-nums"
              />
              {errors.whatsapp && (
                <p className="mt-1 text-xs text-red-400">{errors.whatsapp}</p>
              )}
            </div>
          </div>

          {submitState === 'error' && (
            <div className="flex items-start gap-2.5 rounded-xl border border-red-500/35 bg-red-500/10 p-3.5 text-xs text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <span>{submitErrorMsg}</span>
            </div>
          )}

          {submitState === 'sent' && INTEGRATIONS_CONFIG.proposalEndpointUrl && (
            <div className="flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              <span>
                Solicitação encaminhada ao canal comercial configurado. Nossa equipe dará
                continuidade ao atendimento.
              </span>
            </div>
          )}

          {submitState === 'sent' && whatsappUrl && !INTEGRATIONS_CONFIG.proposalEndpointUrl && (
            <div className="space-y-3 rounded-xl border border-orange-500/35 bg-orange-500/10 p-4 text-xs text-zinc-200">
              <p>Dados validados. Clique abaixo para encaminhar seu resumo pelo WhatsApp comercial:</p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent('click_whatsapp', {
                    plan_id: plan.id,
                    plan_name: plan.name,
                    source: 'proposal_modal',
                  });
                  trackEvent('generate_lead', {
                    plan_id: plan.id,
                    plan_name: plan.name,
                    value: plan.priceMonthly,
                    currency: 'BRL',
                    source: 'whatsapp_handoff',
                  });
                }}
                className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-orange-400"
              >
                <span>Abrir conversa no WhatsApp comercial</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          {submitState === 'pending_config' && (
            <div className="space-y-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-semibold text-white">
                    Dados validados — integração de envio ainda pendente
                  </p>
                  <p className="mt-1 text-zinc-300">
                    Para não simular envios ou contratações, o encaminhamento automático só é
                    ativado quando o link de checkout, webhook ou WhatsApp comercial estiver
                    configurado em <code className="text-amber-300">src/config/integrations.ts</code>.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopySummary}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-medium text-white hover:bg-black/50 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Resumo copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-zinc-300" />
                    <span>Copiar resumo da solicitação</span>
                  </>
                )}
              </button>
            </div>
          )}

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-zinc-950 transition-colors hover:bg-orange-400 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Processando...</span>
                </>
              ) : forwardingConfigured ? (
                <span>Enviar solicitação de proposta</span>
              ) : (
                <span>Validar resumo da solicitação</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
