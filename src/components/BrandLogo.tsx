import { INTEGRATIONS_CONFIG } from '../config/integrations';

interface BrandLogoProps {
  className?: string;
}

/**
 * Renderiza a logo oficial da Flow Genius quando configurada em INTEGRATIONS_CONFIG.officialLogoUrl.
 * Caso ainda não inserida, exibe apenas o wordmark tipográfico institucional sem inventar símbolos.
 */
export function BrandLogo({ className = '' }: BrandLogoProps) {
  if (INTEGRATIONS_CONFIG.officialLogoUrl) {
    return (
      <img
        src={INTEGRATIONS_CONFIG.officialLogoUrl}
        alt="Flow Genius"
        referrerPolicy="no-referrer"
        className={`h-7 w-auto object-contain ${className}`}
      />
    );
  }

  return (
    <span
      className={`inline-flex items-center font-semibold tracking-tight text-[#FAFAFA] whitespace-nowrap shrink-0 select-none ${className}`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <span>FLOW</span>
      <span className="ml-1.5 text-orange-500">GENIUS</span>
    </span>
  );
}
