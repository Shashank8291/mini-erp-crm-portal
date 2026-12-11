import { requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { erpService } from '@/services/erp.service';
import { handleRouteError, jsonPaginated } from '@/lib/response';

export async function GET(request: Request) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.STOCK_READ);
    if (auth.errorResponse) return auth.errorResponse;

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10) || 1;
    const limit = parseInt(searchParams.get('limit') || '20', 10) || 20;

    const { movements, total } = await erpService.getAllStockMovements(page, limit);
    return jsonPaginated(movements, total, page, limit, 'Stock movements retrieved');
  } catch (error) {
    return handleRouteError(error);
  }
}
