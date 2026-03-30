import { NextRequest } from 'next/server';
import { withErrorHandler } from '@/lib/api-handler';
import { successResponse } from '@/lib/api-response';
import { prisma } from '@/lib/prisma';
import { NotFoundError } from '@/lib/errors';

export const GET = withErrorHandler(
  async (_req: NextRequest, { params }) => {
    const portfolio = await prisma.portfolio.findFirst({
      where: {
        slug: params.slug,
        status: 'published',
      },
      select: {
        id: true,
        title: true,
        slug: true,
        templateId: true,
        colorPalette: true,
        content: true,
        publishedAt: true,
      },
    });

    if (!portfolio) throw new NotFoundError('Portfolio');

    return successResponse(portfolio);
  }
);
