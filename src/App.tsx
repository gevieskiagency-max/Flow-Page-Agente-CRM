import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { PLANS_CONFIG, PlanId } from './config/plans';
import { trackEvent } from './lib/tracking';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SolutionSection } from './components/SolutionSection';
import { PricingSection } from './components/PricingSection';
import { MobileConversionBar } from './components/MobileConversionBar';
import { FloatingWhatsappButton } from './components/FloatingWhatsappButton';
import { LegalModalType } from './components/Footer';

const CrmSection = lazy(() =>
  import('./components/CrmSection').then((m) => ({ default: m.CrmSection }))
);
const FinalCtaSection = lazy(() =>
  import('./components/FinalCtaSection').then((m) => ({
    default: m.FinalCtaSection,
  }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const ProposalModal = lazy(() =>
  import('./components/ProposalModal').then((m) => ({ default: m.ProposalModal }))
);
const LegalModal = lazy(() =>
  import('./components/LegalModal').then((m) => ({ default: m.LegalModal }))
);

export default function App() {
  const [proposalOpen, setProposalOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<PlanId>('FLOW_SMART');
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);
  const pricingRef = useRef<HTMLDivElement | null>(null);
  const pricingTrackedRef = useRef(false);

  useEffect(() => {
    trackEvent('page_view', { source: 'landing_page' });
  }, []);

  useEffect(() => {
    const el = pricingRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !pricingTrackedRef.current) {
            pricingTrackedRef.current = true;
            trackEvent('view_pricing', { source: 'scroll_section' });
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handlePlanAction = (planId: PlanId = 'FLOW_SMART') => {
    const plan = PLANS_CONFIG[planId];
    trackEvent('select_plan', {
      plan_id: plan.id,
      plan_name: plan.name,
      value: plan.priceMonthly,
      currency: 'BRL',
    });

    if (plan.checkoutUrl) {
      trackEvent('begin_checkout', {
        plan_id: plan.id,
        plan_name: plan.name,
        value: plan.priceMonthly,
        currency: 'BRL',
      });
      window.location.assign(plan.checkoutUrl);
      return;
    }

    setSelectedPlanId(plan.id);
    setProposalOpen(true);
  };

  const scrollToPlans = () => {
    const target = document.getElementById('planos');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030305] text-[#FAFAFA]">
      <Navbar onSelectCta={scrollToPlans} />

      <main>
        {/* Bloco 1: Hero Cinematográfica */}
        <HeroSection
          onPrimaryCta={(planId) => handlePlanAction(planId ?? 'FLOW_SMART')}
          onSecondaryCta={scrollToPlans}
        />

        {/* Bloco 2: Solução em Bento Grid */}
        <SolutionSection />

        {/* Bloco 3: Planos e Preços */}
        <div ref={pricingRef}>
          <PricingSection onSelectPlan={handlePlanAction} />
        </div>

        {/* Bloco 4: Demonstração Cinematográfica do CRM */}
        <Suspense fallback={<div className="py-20" aria-hidden="true" />}>
          <CrmSection onSelectBusiness={handlePlanAction} />

          {/* Bloco 5: CTA Final, FAQ Compacto e Rodapé */}
          <FinalCtaSection
            onStartNow={scrollToPlans}
            onTalkSpecialist={() => handlePlanAction('FLOW_SMART')}
          />
          <FaqSection />
        </Suspense>
      </main>

      <Suspense fallback={null}>
        <Footer
          onSelectPlan={handlePlanAction}
          onOpenContact={() => handlePlanAction('FLOW_SMART')}
          onOpenLegal={(type) => setLegalModal(type)}
        />
      </Suspense>

      {!proposalOpen && !legalModal && (
        <>
          <MobileConversionBar onChoosePlan={scrollToPlans} />
          <FloatingWhatsappButton />
        </>
      )}

      <Suspense fallback={null}>
        <ProposalModal
          isOpen={proposalOpen}
          initialPlanId={selectedPlanId}
          onClose={() => setProposalOpen(false)}
        />
        <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      </Suspense>
    </div>
  );
}
