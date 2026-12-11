import ProtectedRoute from '@/components/layout/ProtectedRoute';
import ProductsView from '@/components/erp/ProductsView';

export default function ProductsPage() {
  return (
    <ProtectedRoute>
      <ProductsView />
    </ProtectedRoute>
  );
}
