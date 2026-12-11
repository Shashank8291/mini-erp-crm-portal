import ProtectedRoute from '@/components/layout/ProtectedRoute';
import StockMovementsView from '@/components/erp/StockMovementsView';

export default function StockMovementsPage() {
  return (
    <ProtectedRoute roles={['Admin', 'Warehouse']}>
      <StockMovementsView />
    </ProtectedRoute>
  );
}
