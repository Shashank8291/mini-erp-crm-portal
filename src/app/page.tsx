'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import StudioBackdrop from '@/components/visuals/StudioBackdrop';

const HASH_ROUTE_MAP: Record<string, string> = {
  '#/login': '/login',
  '#/dashboard': '/dashboard',
  '#/customers': '/customers',
  '#/products': '/products',
  '#/stock': '/stock',
  '#/orders': '/orders',
  '#/profile': '/profile',
};

export default function RootPage() {
  const { isAuthenticated, isReady } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isReady) return;

    const hash = typeof window !== 'undefined' ? window.location.hash : '';
    if (hash && HASH_ROUTE_MAP[hash]) {
      router.replace(HASH_ROUTE_MAP[hash]);
      return;
    }

    router.replace(isAuthenticated ? '/dashboard' : '/login');
  }, [isReady, isAuthenticated, router]);

  return (
    <>
      <StudioBackdrop />
      <div className="login-page">
        <div className="loading-spinner">
          <div className="spinner" />
        </div>
      </div>
    </>
  );
}
