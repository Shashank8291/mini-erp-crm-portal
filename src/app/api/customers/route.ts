import { requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { crmService } from '@/services/crm.service';
import { createCustomerSchema } from '@/lib/validators';
import {
  handleRouteError,
  jsonPaginated,
  jsonSuccess,
  parseAndValidateBody,
} from '@/lib/response';

export async function GET(request: Request) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.CUSTOMERS_READ);
    if (auth.errorResponse) return auth.errorResponse;

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10) || 1;
    const limit = parseInt(searchParams.get('limit') || '10', 10) || 10;
    const search = searchParams.get('search') || undefined;
    const status = searchParams.get('status') || undefined;
    const type = searchParams.get('type') || undefined;

    const { customers, total } = await crmService.getAllCustomers(
      page,
      limit,
      search,
      status,
      type
    );
    return jsonPaginated(customers, total, page, limit, 'Customers retrieved');
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: Request) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.CUSTOMERS_WRITE);
    if (auth.errorResponse) return auth.errorResponse;

    const { data, errorResponse } = await parseAndValidateBody(request, createCustomerSchema);
    if (errorResponse || !data) return errorResponse!;

    const customer = await crmService.createCustomer(data);
    return jsonSuccess(customer, 'Customer created successfully', 201);
  } catch (error) {
    return handleRouteError(error);
  }
}
