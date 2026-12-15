import { Outlet } from 'react-router-dom';
import { InterviewTopBar } from '../components/navigation/InterviewTopBar';

export function InterviewLayout({ topBarProps = {}, children }) {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <InterviewTopBar {...topBarProps} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
