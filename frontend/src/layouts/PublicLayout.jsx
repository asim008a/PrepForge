import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PublicHeader } from '../components/navigation/PublicHeader';
import { PublicFooter } from '../components/navigation/PublicFooter';

export function PublicLayout({ children }) {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-canvas text-ink">
      <PublicHeader isAuthenticated={isAuthenticated} />
      <main className="flex-1">{children ?? <Outlet />}</main>
      <PublicFooter />
    </div>
  );
}
