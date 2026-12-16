import { Outlet } from 'react-router-dom';
import { InterviewTopBar } from '../components/navigation/InterviewTopBar';

export function InterviewLayout({ topBarProps = {}, children }) {
  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-booth-bg text-booth-ink">
      <InterviewTopBar {...topBarProps} />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-6 sm:px-6">
        {children ?? <Outlet />}
      </main>
    </div>
  );
}
