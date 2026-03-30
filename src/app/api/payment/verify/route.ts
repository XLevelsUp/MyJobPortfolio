import { NextRequest } from 'next/server';
import { withErrorHandler } from '@/lib/api-handler';
import { successResponse, errorResponse } from '@/lib/api-response';
import { getRequiredSession } from '@/lib/get-session';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';
import crypto from 'crypto';

const verifySchema = z.object({
  razorpayOrderId: z.string(),
  razorpayPaymentId: z.string(),
  razorpaySignature: z.string(),
  portfolioId: z.string(),
});

export const POST = withErrorHandler(async (req: NextRequest) => {
  const session = await getRequiredSession();
  const body = await req.json();
  const {
    razorpayOrderId,
    razorpayPaymentId,
    razorpaySignature,
    portfolioId,
  } = verifySchema.parse(body);

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest('hex');

  if (expectedSignature !== razorpaySignature) {
    return errorResponse(
      'INVALID_SIGNATURE',
      'Payment verification failed',
      400
    );
  }

  await prisma.payment.upsert({
    where: { portfolioId },
    create: {
      portfolioId,
      userId: session.user.id,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
      amount: 49900,
      currency: 'INR',
      status: 'captured',
    },
    update: {
      razorpayPaymentId,
      razorpaySignature,
      status: 'captured',
    },
  });

  return successResponse({ verified: true, portfolioId });
});
