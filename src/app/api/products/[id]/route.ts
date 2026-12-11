import { authenticateRequest, requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { erpService } from '@/services/erp.service';
import { updateProductSchema } from '@/lib/validators';
import {
  handleRouteError,
  jsonError,
  jsonSuccess,
  parseAndValidateBody,
} from '@/lib/response';

export async function GET(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = authenticateRequest(request);
    if (auth.errorResponse) return auth.errorResponse;

    const { id } = await context.params;
    const productId = parseInt(id, 10);
    if (Number.isNaN(productId)) return jsonError('Invalid product ID', 400);

    const product = await erpService.getProductById(productId);
    return jsonSuccess(product, 'Product retrieved');
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.PRODUCTS_WRITE);
    if (auth.errorResponse) return auth.errorResponse;

    const { id } = await context.params;
    const productId = parseInt(id, 10);
    if (Number.isNaN(productId)) return jsonError('Invalid product ID', 400);

    const { data, errorResponse } = await parseAndValidateBody(request, updateProductSchema);
    if (errorResponse || !data) return errorResponse!;

    const product = await erpService.updateProduct(productId, data);
    return jsonSuccess(product, 'Product updated successfully');
  } catch (error) {
    return handleRouteError(error);
  }
}
