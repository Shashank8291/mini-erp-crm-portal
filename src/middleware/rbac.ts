import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/jwt';
import { jsonError } from '@/lib/response';
import type { JwtPayload, UserRole } from '@/types';

interface AuthGuardResult {
  user?: JwtPayload;
  errorResponse?: NextResponse;
}

/**
 * Verifies the Bearer JWT token from the Authorization header.
 */
export function authenticateRequest(request: Request): AuthGuardResult {
  const authHeader = request.headers.get('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return {
      errorResponse: jsonError(
        'Authentication required. Please provide a valid token.',
        401
      ),
    };
  }

  const token = authHeader.slice(7).trim();

  try {
    const decoded = verifyToken(token);
    return { user: decoded };
  } catch {
    return {
      errorResponse: jsonError('Invalid or expired token', 401),
    };
  }
}

/**
 * Port of Express authorizeRoles middleware:
 * Authenticates the request and enforces the 4-role RBAC permission matrix.
 */
export function requireAuthAndRoles(
  request: Request,
  ...allowedRoles: UserRole[]
): AuthGuardResult {
  const auth = authenticateRequest(request);
  if (auth.errorResponse || !auth.user) {
    return auth;
  }

  if (allowedRoles.length > 0 && !allowedRoles.includes(auth.user.role)) {
    return {
      errorResponse: jsonError(
        `Access denied. Required roles: ${allowedRoles.join(', ')}`,
        403
      ),
    };
  }

  return { user: auth.user };
}

/**
 * Declarative 4-role permission matrix reference matching original Express routers.
 */
export const ROLE_PERMISSIONS = {
  CUSTOMERS_READ: ['Admin', 'Sales', 'Accounts'] as UserRole[],
  CUSTOMERS_WRITE: ['Admin', 'Sales'] as UserRole[],
  PRODUCTS_READ: ['Admin', 'Sales', 'Warehouse', 'Accounts'] as UserRole[],
  PRODUCTS_WRITE: ['Admin', 'Warehouse'] as UserRole[],
  STOCK_READ: ['Admin', 'Warehouse'] as UserRole[],
  STOCK_WRITE: ['Admin', 'Warehouse'] as UserRole[],
  ORDERS_READ: ['Admin', 'Sales', 'Accounts'] as UserRole[],
  ORDERS_WRITE: ['Admin', 'Sales'] as UserRole[],
  DASHBOARD_READ: ['Admin', 'Sales', 'Warehouse', 'Accounts'] as UserRole[],
} as const;
