import { requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { erpService } from '@/services/erp.service';
import { handleRouteError, jsonError, jsonSuccess } from '@/lib/response';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.ORDERS_READ);
    if (auth.errorResponse) return auth.errorResponse;

    const { id } = await context.params;
    const orderId = parseInt(id, 10);
    if (Number.isNaN(orderId)) return jsonError('Invalid order ID', 400);

    const order = await erpService.getOrderById(orderId);
    return jsonSuccess(order, 'Order retrieved');
  } catch (error) {
    return handleRouteError(error);
  }
}
