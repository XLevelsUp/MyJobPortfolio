import { NextRequest, NextResponse } from 'next/server';
import { AppError } from './errors';
import { errorResponse } from './api-response';
import { ZodError } from 'zod';

type RouteHandler = (
  req: NextRequest,
  context: { params: Record<string, string> }
) => Promise<NextResponse>;

export function withErrorHandler(handler: RouteHandler): RouteHandler {
  return async (req, context) => {
    try {
      return await handler(req, context);
    } catch (error) {
      if (error instanceof ZodError) {
        return errorResponse(
          'VALIDATION_ERROR',
          'Invalid request data',
          422,
          { fields: error.flatten().fieldErrors }
        );
      }
      if (error instanceof AppError) {
        return errorResponse(
          error.code,
          error.message,
          error.statusCode,
          error.details
        );
      }
      console.error('[API Error]', error);
      return errorResponse(
        'INTERNAL_SERVER_ERROR',
        'An unexpected error occurred',
        500
      );
    }
  };
}
