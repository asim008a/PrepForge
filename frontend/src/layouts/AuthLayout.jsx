import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BrandMark } from '../components/navigation/BrandMark';

export function AuthLayout({
  heading = 'Welcome to PrepForge',
  subheading = 'Build and refine interview skills through structured rehearsal and rubric-based feedback.',
  children,
}) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-canvas text-ink lg:grid lg:grid-cols-12">
      <aside className="hidden border-r border-booth-border bg-booth-bg px-10 py-10 text-booth-ink lg:col-span-5 lg:flex lg:flex-col lg:justify-between">
        <div>
          <BrandMark to="/" variant="dark" showTagline />
        </div>

        <div className="max-w-md space-y-4">
          <h1 className="text-3xl font-semibold tracking-tight text-booth-ink">{heading}</h1>
          <p className="text-sm leading-relaxed text-slate-300">{subheading}</p>
        </div>

        <div className="border-t border-booth-border pt-6 text-xs text-slate-400">
          Focused preparation workspace · Resume, role, and rubric-driven practice
        </div>
      </aside>

      <div className="flex min-h-screen min-w-0 flex-col lg:col-span-7">
        <div className="flex items-center justify-between border-b border-border bg-surface px-4 py-3.5 sm:px-6 lg:border-b-0 lg:bg-transparent lg:px-10 lg:pt-8">
          <div className="lg:hidden">
            <BrandMark to="/" />
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary lg:ml-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to home</span>
          </Link>
        </div>

        <main className="flex flex-1 items-center justify-center px-4 py-10 sm:px-6 lg:px-10">
          <div className="w-full max-w-md">{children ?? <Outlet />}</div>
        </main>
      </div>
    </div>
  );
}
