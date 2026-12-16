import { useCallback, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import {
  HERO_PREVIEW_SAMPLE,
  WORKFLOW_STEPS,
  CONNECTED_PREPARATION_DATA,
  CAPABILITIES_DATA,
  PRODUCT_PREVIEW_TRACKS,
} from '../data/landingSamples';
import { HeroSection } from '../components/landing/HeroSection';
import { WorkflowSection } from '../components/landing/WorkflowSection';
import { ConnectedPreparationSection } from '../components/landing/ConnectedPreparationSection';
import { CapabilitiesSection } from '../components/landing/CapabilitiesSection';
import { ProductPreview } from '../components/landing/ProductPreview';
import { FinalCTA } from '../components/landing/FinalCTA';

function scrollToTargetId(elementId) {
  const target = document.getElementById(elementId);
  if (!target) return;
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
}

export function LandingPage() {
  useDocumentTitle('');
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace(/^#/, '');
    scrollToTargetId(id);
  }, [location.hash]);

  const handleExploreWorkflow = useCallback(() => {
    scrollToTargetId('workflow');
  }, []);

  return (
    <>
      <HeroSection
        previewSample={HERO_PREVIEW_SAMPLE}
        onExploreWorkflow={handleExploreWorkflow}
      />
      <WorkflowSection steps={WORKFLOW_STEPS} />
      <ConnectedPreparationSection data={CONNECTED_PREPARATION_DATA} />
      <CapabilitiesSection data={CAPABILITIES_DATA} />
      <ProductPreview tracks={PRODUCT_PREVIEW_TRACKS} />
      <FinalCTA />
    </>
  );
}
