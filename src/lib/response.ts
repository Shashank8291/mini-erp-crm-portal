import { NextResponse } from 'next/server';
import { ZodError, ZodSchema } from 'zod';

export class AppError extends Error {
  statusCode: number;
  errors?: unknown;

  constructor(message: string, statusCode = 500, errors?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

export function jsonSuccess<T>(data: T, message = 'Success', status = 200) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status }
  );
}

export function jsonError(message = 'Internal Server Error', status = 500, errors: unknown = null) {
  return NextResponse.json(
    {
      success: false,
      message,
      errors,
    },
    { status }
  );
}

export function jsonPaginated<T>(
  data: T[],
  total: number,
  page: number,
  limit: number,
  message = 'Success'
) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    },
    { status: 200 }
  );
}

export async function parseAndValidateBody<T>(
  request: Request,
  schema: ZodSchema<T>
): Promise<{ data?: T; errorResponse?: NextResponse }> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return { errorResponse: jsonError('Invalid JSON request body', 400) };
  }

  try {
    const data = schema.parse(rawBody);
    return { data };
  } catch (error) {
    if (error instanceof ZodError) {
      const formattedErrors = error.errors.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));
      return { errorResponse: jsonError('Validation failed', 400, formattedErrors) };
    }
    throw error;
  }
}

export function handleRouteError(error: unknown) {
  if (error instanceof AppError) {
    return jsonError(error.message, error.statusCode, error.errors || null);
  }
  const errObj = error as { statusCode?: number; message?: string };
  if (errObj && typeof errObj.statusCode === 'number') {
    return jsonError(errObj.message || 'Request failed', errObj.statusCode);
  }
  const message = error instanceof Error ? error.message : 'Internal Server Error';
  console.error('❌ Unhandled API Error:', message);
  return jsonError(message, 500);
}
