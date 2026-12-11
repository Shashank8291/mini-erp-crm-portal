import { authenticateRequest } from '@/middleware/rbac';
import { authService } from '@/services/auth.service';
import { updateProfileSchema } from '@/lib/validators';
import { handleRouteError, jsonSuccess, parseAndValidateBody } from '@/lib/response';

export async function PUT(request: Request) {
  try {
    const auth = authenticateRequest(request);
    if (auth.errorResponse || !auth.user) return auth.errorResponse!;

    const { data, errorResponse } = await parseAndValidateBody(request, updateProfileSchema);
    if (errorResponse || !data) return errorResponse!;

    const updatedUser = await authService.updateUserProfile(auth.user.userId, data);
    return jsonSuccess(updatedUser, 'Profile updated successfully');
  } catch (error) {
    return handleRouteError(error);
  }
}
