import { requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { erpService } from '@/services/erp.service';
import { updateOrderStatusSchema } from '@/lib/validators';
import {
  handleRouteError,
  jsonError,
  jsonSuccess,
  parseAndValidateBody,
} from '@/lib/response';

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.ORDERS_WRITE);
    if (auth.errorResponse || !auth.user) return auth.errorResponse!;

    const { id } = await context.params;
    const orderId = parseInt(id, 10);
    if (Number.isNaN(orderId)) return jsonError('Invalid order ID', 400);

    const { data, errorResponse } = await parseAndValidateBody(
      request,
      updateOrderStatusSchema
    );
    if (errorResponse || !data) return errorResponse!;

    const order = await erpService.updateOrderStatus(
      orderId,
      data.status,
      auth.user.userId
    );
    return jsonSuccess(order, `Order status updated to ${data.status}`);
  } catch (error) {
    return handleRouteError(error);
  }
}
