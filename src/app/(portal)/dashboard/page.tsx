import ProtectedRoute from '@/components/layout/ProtectedRoute';
import DashboardView from '@/components/erp/DashboardView';

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardView />
    </ProtectedRoute>
  );
}
