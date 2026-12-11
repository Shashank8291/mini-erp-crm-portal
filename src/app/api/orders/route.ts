import { requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { erpService } from '@/services/erp.service';
import { createOrderSchema } from '@/lib/validators';
import {
  handleRouteError,
  jsonPaginated,
  jsonSuccess,
  parseAndValidateBody,
} from '@/lib/response';

export async function GET(request: Request) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.ORDERS_READ);
    if (auth.errorResponse) return auth.errorResponse;

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10) || 1;
    const limit = parseInt(searchParams.get('limit') || '10', 10) || 10;
    const status = searchParams.get('status') || undefined;
    const search = searchParams.get('search') || undefined;

    const { orders, total } = await erpService.getAllOrders(page, limit, status, search);
    return jsonPaginated(orders, total, page, limit, 'Orders retrieved');
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: Request) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.ORDERS_WRITE);
    if (auth.errorResponse || !auth.user) return auth.errorResponse!;

    const { data, errorResponse } = await parseAndValidateBody(request, createOrderSchema);
    if (errorResponse || !data) return errorResponse!;

    const order = await erpService.createOrder({
      customer_id: data.customer_id,
      items: data.items,
      status: data.status ?? 'Draft',
      created_by: auth.user.userId,
    });
    return jsonSuccess(order, 'Order created successfully', 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
