import { prisma } from './prisma';
import { NotFoundError, AuthorizationError } from './errors';

export async function validatePortfolioOwnership(
  portfolioId: string,
  userId: string
) {
  const portfolio = await prisma.portfolio.findUnique({
    where: { id: portfolioId },
  });

  if (!portfolio) {
    throw new NotFoundError('Portfolio');
  }

  if (portfolio.userId !== userId) {
    throw new AuthorizationError();
  }

  return portfolio;
}
