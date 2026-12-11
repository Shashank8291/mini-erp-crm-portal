import { authService } from '@/services/auth.service';
import { loginSchema } from '@/lib/validators';
import { handleRouteError, jsonSuccess, parseAndValidateBody } from '@/lib/response';

export async function POST(request: Request) {
  try {
    const { data, errorResponse } = await parseAndValidateBody(request, loginSchema);
    if (errorResponse || !data) return errorResponse!;

    const result = await authService.loginUser(data.email, data.password);
    return jsonSuccess(result, 'Login successful');
  } catch (error) {
    return handleRouteError(error);
  }
}
