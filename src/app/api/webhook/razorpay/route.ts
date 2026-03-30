import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get('x-razorpay-signature') ?? '';

  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET!)
    .update(body)
    .digest('hex');

  if (expectedSignature !== signature) {
    return NextResponse.json(
      { error: 'Invalid signature' },
      { status: 400 }
    );
  }

  const event = JSON.parse(body);

  if (event.event === 'payment.captured') {
    const payment = event.payload.payment.entity;
    const portfolioId = payment.notes?.portfolioId;

    if (portfolioId) {
      await prisma.payment.updateMany({
        where: { razorpayOrderId: payment.order_id },
        data: {
          status: 'captured',
          razorpayPaymentId: payment.id,
        },
      });
    }
  }

  return NextResponse.json({ received: true });
}
