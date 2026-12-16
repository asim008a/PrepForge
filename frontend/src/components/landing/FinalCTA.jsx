import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export function FinalCTA() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="border-t border-border bg-canvas py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 rounded-xl border border-booth-border bg-booth-bg px-6 py-10 text-booth-ink sm:px-10 sm:py-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2
              id="final-cta-heading"
              className="text-2xl font-semibold tracking-[-0.02em] text-booth-ink sm:text-[28px]"
            >
              Your next interview deserves better preparation.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
              Build a preparation plan around the role you want and the experience you already
              have.
            </p>
          </div>

          <div className="shrink-0">
            <Button as={Link} to="/register" variant="primary" size="lg">
              Get started
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
