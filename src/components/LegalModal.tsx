import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LegalModalType } from './Footer';

interface LegalModalProps {
  type: LegalModalType;
  onClose: () => void;
}

const LEGAL_CONTENT: Record<
  Exclude<LegalModalType, null>,
  { title: string; paragraphs: string[] }
> = {
  privacy: {
    title: 'Política de Privacidade',
    paragraphs: [
      'A Flow Genius trata os dados informados nos formulários desta página exclusivamente para fins de atendimento comercial, apresentação de proposta e configuração dos serviços solicitados.',
      'Nenhuma credencial, token privado ou dado sensível é armazenado sem o consentimento necessário para a prestação do serviço. As políticas completas de privacidade e tratamento de dados devem ser confirmadas junto aos canais institucionais oficiais antes da publicação final.',
    ],
  },
  terms: {
    title: 'Termos de Uso',
    paragraphs: [
      'Os planos Flow Start, Flow Smart e Flow Business seguem o escopo de funcionalidades descrito nesta página e as condições comerciais confirmadas no momento da contratação.',
      'Solicitações fora do escopo padrão, limites operacionais do agente de inteligência artificial, tarifas externas de mensageria e regras de cancelamento ou migração são regidos pelo contrato comercial vigente.',
    ],
  },
  commercial: {
    title: 'Informações Comerciais',
    paragraphs: [
      'Marca: Flow Genius (https://www.flowgenius.com.br/ · https://crm.flowgenius.com.br/).',
      'Valores mensais apresentados: Flow Start (R$ 297/mês), Flow Smart (R$ 497/mês) e Flow Business (R$ 697/mês), sem taxa de desenvolvimento ou implantação dentro do escopo contratado.',
      'Dados cadastrais completos (razão social, CNPJ, endereço e telefone oficial de atendimento) devem ser inseridos e confirmados antes da publicação definitiva em ambiente de produção.',
    ],
  },
};

export function LegalModal({ type, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!type) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [type, onClose]);

  if (!type) return null;

  const content = LEGAL_CONTENT[type];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
    >
      <div className="w-full max-w-lg rounded-2xl border border-white/12 bg-[#0D0D13] p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
          <h2 id="legal-modal-title" className="text-lg font-bold text-white">
            {content.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:bg-white/[0.06] hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-300">
          {content.paragraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-white/[0.08] px-4 py-2 text-xs font-semibold text-white hover:bg-white/[0.14] cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
}
