'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  roles?: string[];
}

export default function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
  const { isAuthenticated, isReady, user } = useAuth();
  const router = useRouter();

  const unauthorized = isReady && roles && user && !roles.includes(user.role);

  useEffect(() => {
    if (!isReady) return;
    if (!isAuthenticated) {
      router.replace('/login');
    } else if (unauthorized) {
      router.replace('/dashboard');
    }
  }, [isReady, isAuthenticated, unauthorized, router]);

  if (!isReady || !isAuthenticated || unauthorized) {
    return (
      <div className="loading-spinner">
        <div className="spinner" />
      </div>
    );
  }

  return <>{children}</>;
}
