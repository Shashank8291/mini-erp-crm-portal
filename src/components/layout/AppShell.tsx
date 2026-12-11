'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Sidebar from './Sidebar';
import StudioBackdrop from '@/components/visuals/StudioBackdrop';
import { MenuHamburgerIcon, CloseCrossIcon, RubberStampIcon } from '@/components/icons/BespokeIcons';

const ROUTE_TITLES: Record<string, string> = {
  '/dashboard': 'Executive Overview',
  '/customers': 'CRM Directory',
  '/products': 'Catalog & Inventory',
  '/stock': 'Stock Ledger',
  '/orders': 'Sales Orders',
  '/profile': 'Account Preferences',
};

export default function AppShell({ children }: { children: ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, isAuthenticated, isReady } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (isReady && !isAuthenticated) {
      router.replace('/login');
    }
  }, [isReady, isAuthenticated, router]);

  if (!isReady || !isAuthenticated) {
    return (
      <>
        <StudioBackdrop />
        <div className="app-layout" style={{ justifyContent: 'center', alignItems: 'center' }}>
          <div className="loading-spinner">
            <div className="spinner" />
          </div>
        </div>
      </>
    );
  }

  const topTitle = ROUTE_TITLES[pathname || ''] || 'Operations Portal';

  return (
    <>
      <StudioBackdrop />
      <div className="app-layout">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(!sidebarOpen)} />

        <div className="workspace-wrapper">
          <header className="app-topbar">
            <div className="topbar-left">
              <button
                className="hamburger"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Toggle navigation menu"
              >
                {sidebarOpen ? <CloseCrossIcon size={18} /> : <MenuHamburgerIcon size={18} />}
              </button>
              <span className="topbar-route-title">{topTitle}</span>
            </div>

            <div className="topbar-right">
              <div className="topbar-role-pill">
                <RubberStampIcon size={15} />
                <span>{user?.role || 'Operator'} Access</span>
              </div>

              <div
                className="topbar-user-pill"
                onClick={() => router.push('/profile')}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    router.push('/profile');
                  }
                }}
                title="Open Account Preferences"
              >
                <div className="topbar-avatar">
                  {user?.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div className="topbar-user-meta">
                  <span className="topbar-user-name">{user?.name || 'Operator'}</span>
                  <span className="topbar-user-role">{user?.role || 'Member'}</span>
                </div>
              </div>
            </div>
          </header>

          <main className="main-content">{children}</main>
        </div>
      </div>
    </>
  );
}
