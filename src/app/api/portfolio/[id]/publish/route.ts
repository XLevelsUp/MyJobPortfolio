import { NextRequest } from 'next/server';
import { withErrorHandler } from '@/lib/api-handler';
import { successResponse, errorResponse } from '@/lib/api-response';
import { getRequiredSession } from '@/lib/get-session';
import { validatePortfolioOwnership } from '@/lib/validate-ownership';
import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export const POST = withErrorHandler(
  async (_req: NextRequest, { params }) => {
    const session = await getRequiredSession();
    await validatePortfolioOwnership(params.id, session.user.id);

    const payment = await prisma.payment.findUnique({
      where: { portfolioId: params.id },
    });

    if (!payment || payment.status !== 'captured') {
      return errorResponse(
        'PAYMENT_REQUIRED',
        'Payment must be completed before publishing',
        402
      );
    }

    const published = await prisma.portfolio.update({
      where: { id: params.id },
      data: {
        status: 'published',
        publishedAt: new Date(),
      },
      select: { id: true, slug: true, status: true, publishedAt: true },
    });

    revalidatePath(`/portfolio/${published.slug}`);

    return successResponse(published);
  }
);
