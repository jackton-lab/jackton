/**
 * Servis Integrasi Midtrans (The Money Maker).
 * Menangani pembuatan transaksi dan sinkronisasi status pembayaran secara otonom.
 */

const MIDTRANS_SERVER_KEY = process.env.MIDTRANS_SERVER_KEY;
const MIDTRANS_API_URL = process.env.NODE_ENV === 'production'
  ? 'https://app.midtrans.com/snap/v1/transactions'
  : 'https://app.sandbox.midtrans.com/snap/v1/transactions';

const MIDTRANS_STATUS_URL = process.env.NODE_ENV === 'production'
  ? 'https://api.midtrans.com/v2'
  : 'https://api.sandbox.midtrans.com/v2';

export interface MidtransTransactionParams {
  order_id: string;
  gross_amount: number;
  customer_details: {
    first_name: string;
    email?: string;
    phone: string;
  };
  item_details: {
    id: string;
    price: number;
    quantity: number;
    name: string;
  }[];
}

/**
 * Membuat transaksi baru di Midtrans dan mengembalikan Snap Token.
 * Harus dipanggil dari sisi server (API Route).
 */
export const createMidtransTransaction = async (params: MidtransTransactionParams) => {
  if (!MIDTRANS_SERVER_KEY) throw new Error('MIDTRANS_SERVER_KEY missing');

  const authHeader = Buffer.from(`${MIDTRANS_SERVER_KEY}:`).toString('base64');

  const response = await fetch(MIDTRANS_API_URL, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': `Basic ${authHeader}`
    },
    body: JSON.stringify({
      transaction_details: { order_id: params.order_id, gross_amount: params.gross_amount },
      customer_details: params.customer_details,
      item_details: params.item_details,
      usage_limit: 1
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error_messages?.[0] || 'Midtrans API Error');
  }

  return await response.json();
};

/**
 * Memverifikasi status pembayaran langsung ke API Midtrans.
 */
export const verifyMidtransPayment = async (orderId: string) => {
  if (!MIDTRANS_SERVER_KEY) throw new Error('MIDTRANS_SERVER_KEY missing');

  const authHeader = Buffer.from(`${MIDTRANS_SERVER_KEY}:`).toString('base64');
  
  const response = await fetch(`${MIDTRANS_STATUS_URL}/${orderId}/status`, {
    method: 'GET',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
      'Authorization': `Basic ${authHeader}`
    }
  });

  if (!response.ok) return null;
  return await response.json();
};
