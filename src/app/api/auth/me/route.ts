import { authenticateRequest } from '@/middleware/rbac';
import { authService } from '@/services/auth.service';
import { handleRouteError, jsonSuccess } from '@/lib/response';

export async function GET(request: Request) {
  try {
    const auth = authenticateRequest(request);
    if (auth.errorResponse || !auth.user) return auth.errorResponse!;

    const user = await authService.getUserById(auth.user.userId);
    return jsonSuccess(user, 'User profile retrieved');
  } catch (error) {
    return handleRouteError(error);
  }
}
