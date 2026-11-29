export type ReservationStatus = 'ACTIVE' | 'CANCELLED';

export type PaymentMethod = 'DEBIT' | 'CREDIT' | 'PIX' | 'CASH';

export interface Reservation {
  id: string;
  roomId: string;
  guestId: string;
  guestsCount: number;
  checkIn: Date;
  checkOut: Date;
  paymentMethod: PaymentMethod;
  status: ReservationStatus;
}