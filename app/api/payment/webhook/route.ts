import { NextResponse } from 'next/server';
import { updateBookingPayment } from '@/services/booking/manageBooking';
import crypto from 'crypto';

/**
 * Endpoint Webhook Midtrans (The Money Maker).
 * Menangani notifikasi status pembayaran secara real-time dari Midtrans.
 * Dilengkapi dengan verifikasi Signature Key untuk keamanan nasional.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const {
      order_id,
      status_code,
      gross_amount,
      signature_key,
      transaction_status,
      transaction_id
    } = body;

    // 1. Verifikasi Signature Key
    // Formula: SHA512(order_id + status_code + gross_amount + ServerKey)
    const serverKey = process.env.MIDTRANS_SERVER_KEY || '';
    const hash = crypto.createHash('sha512')
      .update(`${order_id}${status_code}${gross_amount}${serverKey}`)
      .digest('hex');

    if (hash !== signature_key) {
      console.error('Invalid Midtrans Signature Key detected.');
      return NextResponse.json({ error: 'Invalid Signature' }, { status: 401 });
    }

    // 2. Mapping Status Midtrans ke Database Jackton
    let payment_status: 'success' | 'failed' | 'pending' | 'expired' = 'pending';

    if (transaction_status === 'capture' || transaction_status === 'settlement') {
      payment_status = 'success';
    } else if (transaction_status === 'deny' || transaction_status === 'cancel' || transaction_status === 'expire') {
      payment_status = 'failed';
    } else if (transaction_status === 'pending') {
      payment_status = 'pending';
    }

    // 3. Update Database secara otonom
    await updateBookingPayment(order_id, {
      payment_status,
      transaction_id
    });

    console.log(`Payment Webhook processed for Order ${order_id}: ${payment_status}`);
    
    return NextResponse.json({ message: 'Webhook Processed Successfully' });
  } catch (error: any) {
    console.error('Webhook Error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
