import { requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { crmService } from '@/services/crm.service';
import { updateCustomerSchema } from '@/lib/validators';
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
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.CUSTOMERS_READ);
    if (auth.errorResponse) return auth.errorResponse;

    const { id } = await context.params;
    const customerId = parseInt(id, 10);
    if (Number.isNaN(customerId)) return jsonError('Invalid customer ID', 400);

    const customer = await crmService.getCustomerById(customerId);
    return jsonSuccess(customer, 'Customer retrieved');
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.CUSTOMERS_WRITE);
    if (auth.errorResponse) return auth.errorResponse;

    const { id } = await context.params;
    const customerId = parseInt(id, 10);
    if (Number.isNaN(customerId)) return jsonError('Invalid customer ID', 400);

    const { data, errorResponse } = await parseAndValidateBody(request, updateCustomerSchema);
    if (errorResponse || !data) return errorResponse!;

    const customer = await crmService.updateCustomer(customerId, data);
    return jsonSuccess(customer, 'Customer updated successfully');
  } catch (error) {
    return handleRouteError(error);
  }
}
