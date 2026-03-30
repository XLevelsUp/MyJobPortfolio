import { NextRequest } from 'next/server';
import { withErrorHandler } from '@/lib/api-handler';
import { successResponse } from '@/lib/api-response';
import { getRequiredSession } from '@/lib/get-session';
import { validatePortfolioOwnership } from '@/lib/validate-ownership';
import { razorpay } from '@/lib/razorpay';
import { z } from 'zod';

const PUBLISH_PRICE_PAISE = 49900; // INR 499 in paise

const createOrderSchema = z.object({
  portfolioId: z.string().min(1),
});

export const POST = withErrorHandler(async (req: NextRequest) => {
  const session = await getRequiredSession();
  const body = await req.json();
  const { portfolioId } = createOrderSchema.parse(body);

  await validatePortfolioOwnership(portfolioId, session.user.id);

  // razorpay SDK type returns Promise<RazorpayOrder> & void — cast to resolve
  const order = await (razorpay.orders.create({
    amount: PUBLISH_PRICE_PAISE,
    currency: 'INR',
    receipt: `portfolio_${portfolioId}`,
    notes: {
      portfolioId,
      userId: session.user.id,
    },
  }) as unknown as Promise<{
    id: string;
    amount: number | string;
    currency: string;
  }>);

  return successResponse({
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ?? '',
  });
});
