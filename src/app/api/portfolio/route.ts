import { NextRequest } from 'next/server';
import { withErrorHandler } from '@/lib/api-handler';
import { successResponse } from '@/lib/api-response';
import { getRequiredSession } from '@/lib/get-session';
import { prisma } from '@/lib/prisma';
import { createPortfolioSchema } from '@/lib/validations/portfolio';
import { generateSlug } from '@/lib/utils';

export const GET = withErrorHandler(async (_req: NextRequest) => {
  const session = await getRequiredSession();

  const portfolios = await prisma.portfolio.findMany({
    where: { userId: session.user.id },
    orderBy: { updatedAt: 'desc' },
    select: {
      id: true,
      title: true,
      slug: true,
      status: true,
      templateId: true,
      createdAt: true,
      updatedAt: true,
      publishedAt: true,
    },
  });

  return successResponse(portfolios);
});

export const POST = withErrorHandler(async (req: NextRequest) => {
  const session = await getRequiredSession();
  const body = await req.json();
  const validated = createPortfolioSchema.parse(body);

  const slug = generateSlug(validated.content.firstName);

  const portfolio = await prisma.portfolio.create({
    data: {
      userId: session.user.id,
      title: validated.title,
      slug,
      status: 'draft',
      templateId: 'classic',
      colorPalette: 'default',
      content: validated.content,
    },
  });

  return successResponse(portfolio, undefined, 201);
});
