import { requireAuthAndRoles, ROLE_PERMISSIONS } from '@/middleware/rbac';
import { crmService } from '@/services/crm.service';
import { addNoteSchema } from '@/lib/validators';
import {
  handleRouteError,
  jsonError,
  jsonSuccess,
  parseAndValidateBody,
} from '@/lib/response';

export async function POST(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const auth = requireAuthAndRoles(request, ...ROLE_PERMISSIONS.CUSTOMERS_WRITE);
    if (auth.errorResponse) return auth.errorResponse;

    const { id } = await context.params;
    const customerId = parseInt(id, 10);
    if (Number.isNaN(customerId)) return jsonError('Invalid customer ID', 400);

    const { data, errorResponse } = await parseAndValidateBody(request, addNoteSchema);
    if (errorResponse || !data) return errorResponse!;

    const customer = await crmService.addFollowUpNote(customerId, data.note);
    return jsonSuccess(customer, 'Follow-up note added');
  } catch (error) {
    return handleRouteError(error);
  }
}
