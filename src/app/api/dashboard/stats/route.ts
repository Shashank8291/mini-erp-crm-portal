import { requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { analyticsService } from '@/services/analytics.service';
import { handleRouteError, jsonSuccess } from '@/lib/response';

export async function GET(request: Request) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.DASHBOARD_READ);
    if (auth.errorResponse) return auth.errorResponse;

    const stats = await analyticsService.getDashboardStats();
    return jsonSuccess(stats, 'Dashboard stats retrieved');
  } catch (error) {
    return handleRouteError(error);
  }
}
