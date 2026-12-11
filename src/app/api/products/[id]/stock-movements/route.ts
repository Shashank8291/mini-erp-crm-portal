import { requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { erpService } from '@/services/erp.service';
import { handleRouteError, jsonError, jsonPaginated } from '@/lib/response';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.STOCK_READ);
    if (auth.errorResponse) return auth.errorResponse;

    const { id } = await context.params;
    const productId = parseInt(id, 10);
    if (Number.isNaN(productId)) return jsonError('Invalid product ID', 400);

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10) || 1;
    const limit = parseInt(searchParams.get('limit') || '20', 10) || 20;

    const { movements, total } = await erpService.getProductStockMovements(
      productId,
      page,
      limit
    );
    return jsonPaginated(movements, total, page, limit, 'Product stock movements retrieved');
  } catch (error) {
    return handleRouteError(error);
  }
}
