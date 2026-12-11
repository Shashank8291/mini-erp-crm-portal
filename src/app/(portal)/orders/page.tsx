import ProtectedRoute from '@/components/layout/ProtectedRoute';
import OrdersView from '@/components/erp/OrdersView';

export default function OrdersPage() {
  return (
    <ProtectedRoute roles={['Admin', 'Sales', 'Accounts']}>
      <OrdersView />
    </ProtectedRoute>
  );
}
