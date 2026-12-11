import ProtectedRoute from '@/components/layout/ProtectedRoute';
import CustomersView from '@/components/crm/CustomersView';

export default function CustomersPage() {
  return (
    <ProtectedRoute roles={['Admin', 'Sales', 'Accounts']}>
      <CustomersView />
    </ProtectedRoute>
  );
}
