import { NextResponse } from 'next/server';
import { createMidtransTransaction, verifyMidtransPayment } from '@/services/payment/midtrans';

/**
 * Endpoint API untuk pembuatan token dan verifikasi status pembayaran Midtrans.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await createMidtransTransaction(body);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderId = searchParams.get('order_id');

  if (!orderId) {
    return NextResponse.json({ error: 'Order ID is required' }, { status: 400 });
  }

  try {
    const status = await verifyMidtransPayment(orderId);
    return NextResponse.json(status);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
