import { NextRequest } from 'next/server';
import { withErrorHandler } from '@/lib/api-handler';
import { successResponse } from '@/lib/api-response';
import { getRequiredSession } from '@/lib/get-session';
import { validatePortfolioOwnership } from '@/lib/validate-ownership';
import { prisma } from '@/lib/prisma';
import { updatePortfolioSchema } from '@/lib/validations/portfolio';

export const GET = withErrorHandler(
  async (_req: NextRequest, { params }) => {
    const session = await getRequiredSession();
    const portfolio = await validatePortfolioOwnership(
      params.id,
      session.user.id
    );
    return successResponse(portfolio);
  }
);

export const PATCH = withErrorHandler(
  async (req: NextRequest, { params }) => {
    const session = await getRequiredSession();
    await validatePortfolioOwnership(params.id, session.user.id);

    const body = await req.json();
    const validated = updatePortfolioSchema.parse(body);

    const updated = await prisma.portfolio.update({
      where: { id: params.id },
      data: {
        ...validated,
        updatedAt: new Date(),
      },
    });

    return successResponse(updated);
  }
);

export const DELETE = withErrorHandler(
  async (_req: NextRequest, { params }) => {
    const session = await getRequiredSession();
    await validatePortfolioOwnership(params.id, session.user.id);

    await prisma.portfolio.delete({ where: { id: params.id } });

    return successResponse({ deleted: true });
  }
);
