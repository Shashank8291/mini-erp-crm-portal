import ProtectedRoute from '@/components/layout/ProtectedRoute';
import ProfileView from '@/components/erp/ProfileView';

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileView />
    </ProtectedRoute>
  );
}
