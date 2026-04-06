export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';
export type PaymentStatus = 'pending' | 'success' | 'failed' | 'expired';

export interface PropertyBooking {
  id: string;
  user_id?: string;
  property_id: string;
  property_name: string;
  developer_id: string;
  client_name: string;
  client_wa: string;
  booking_date: string;
  status: BookingStatus;
  payment_status: PaymentStatus;
  transaction_id?: string;
  snap_token?: string;
  amount: number;
  history?: {
    timestamp: string;
    status: BookingStatus;
    payment_status: PaymentStatus;
    note: string;
  }[];
  created_at: string;
}
