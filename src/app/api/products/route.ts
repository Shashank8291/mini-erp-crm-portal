import { authenticateRequest, requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { erpService } from '@/services/erp.service';
import { createProductSchema } from '@/lib/validators';
import {
  handleRouteError,
  jsonPaginated,
  jsonSuccess,
  parseAndValidateBody,
} from '@/lib/response';

export async function GET(request: Request) {
  try {
    const auth = authenticateRequest(request);
    if (auth.errorResponse) return auth.errorResponse;

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10) || 1;
    const limit = parseInt(searchParams.get('limit') || '10', 10) || 10;
    const search = searchParams.get('search') || undefined;
    const category = searchParams.get('category') || undefined;
    const lowStock = searchParams.get('lowStock') === 'true';

    const { products, total } = await erpService.getAllProducts(
      page,
      limit,
      search,
      category,
      lowStock
    );
    return jsonPaginated(products, total, page, limit, 'Products retrieved');
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: Request) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.PRODUCTS_WRITE);
    if (auth.errorResponse) return auth.errorResponse;

    const { data, errorResponse } = await parseAndValidateBody(request, createProductSchema);
    if (errorResponse || !data) return errorResponse!;

    const product = await erpService.createProduct(data);
    return jsonSuccess(product, 'Product created successfully', 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
