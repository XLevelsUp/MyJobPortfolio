import { NextRequest } from 'next/server';
import { withErrorHandler } from '@/lib/api-handler';
import { successResponse } from '@/lib/api-response';
import { getRequiredSession } from '@/lib/get-session';

// Full implementation in Phase 5 — Resume Parsing Pipeline
export const POST = withErrorHandler(async (_req: NextRequest) => {
  await getRequiredSession();
  return successResponse({ message: 'Resume upload — implemented in Phase 5' });
});
