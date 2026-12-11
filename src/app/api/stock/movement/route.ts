import { requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { erpService } from '@/services/erp.service';
import { stockMovementSchema } from '@/lib/validators';
import { handleRouteError, jsonSuccess, parseAndValidateBody } from '@/lib/response';

export async function POST(request: Request) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.STOCK_WRITE);
    if (auth.errorResponse || !auth.user) return auth.errorResponse!;

    const { data, errorResponse } = await parseAndValidateBody(request, stockMovementSchema);
    if (errorResponse || !data) return errorResponse!;

    const result = await erpService.createStockMovement({
      ...data,
      created_by: auth.user.userId,
    });
    return jsonSuccess(result, 'Stock movement recorded', 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
