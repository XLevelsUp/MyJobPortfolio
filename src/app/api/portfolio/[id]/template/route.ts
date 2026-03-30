import { NextRequest } from 'next/server';
import { withErrorHandler } from '@/lib/api-handler';
import { successResponse } from '@/lib/api-response';
import { getRequiredSession } from '@/lib/get-session';
import { validatePortfolioOwnership } from '@/lib/validate-ownership';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const templateSchema = z.object({
  templateId: z.enum(['classic', 'pro', 'modern', 'cool']),
  colorPalette: z.string().min(1),
});

export const PATCH = withErrorHandler(
  async (req: NextRequest, { params }) => {
    const session = await getRequiredSession();
    await validatePortfolioOwnership(params.id, session.user.id);

    const body = await req.json();
    const { templateId, colorPalette } = templateSchema.parse(body);

    const updated = await prisma.portfolio.update({
      where: { id: params.id },
      data: { templateId, colorPalette },
      select: { id: true, templateId: true, colorPalette: true },
    });

    return successResponse(updated);
  }
);
