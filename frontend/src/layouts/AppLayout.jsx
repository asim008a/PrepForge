import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { AppSidebar } from '../components/navigation/AppSidebar';
import { AppTopBar } from '../components/navigation/AppTopBar';

function inferRouteTitle(pathname) {
  if (pathname.startsWith('/setup')) return 'Interview Setup';
  if (pathname.startsWith('/results')) return 'Interview Results';
  if (pathname.startsWith('/dashboard')) return 'Dashboard';
  return 'Workspace';
}

export function AppLayout({ title = '', headerAction = null, onLogout, children }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const resolvedTitle = title || inferRouteTitle(location.pathname);

  const handleLogout = async () => {
    try {
      if (onLogout) {
        await onLogout();
        return;
      }
      await logout();
    } catch {
      // Proceed back to sign-in even if client storage is restricted
    }
    navigate('/login');
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-canvas text-ink">
      <AppSidebar
        user={user}
        onLogout={handleLogout}
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex min-h-screen min-w-0 flex-col lg:pl-60">
        <AppTopBar
          pageTitle={resolvedTitle}
          sidebarOpen={mobileSidebarOpen}
          onOpenSidebar={() => setMobileSidebarOpen(true)}
          action={headerAction}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children ?? <Outlet />}
        </main>
      </div>
    </div>
  );
}
