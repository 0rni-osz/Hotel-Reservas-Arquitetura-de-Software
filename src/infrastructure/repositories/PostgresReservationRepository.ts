import {
  PaymentMethod,
  Reservation,
  ReservationStatus,
} from '../../domain/entities/Reservation';
import { IReservationRepository } from '../../domain/repositories/IReservationRepository';
import { pool } from '../database/postgres';

interface ReservationRow {
  id: string;
  room_id: string;
  guest_id: string;
  guests_count: number;
  check_in: Date | string;
  check_out: Date | string;
  payment_method: string;
  status: string;
}

function mapReservation(row: ReservationRow): Reservation {
  return {
    id: row.id,
    roomId: row.room_id,
    guestId: row.guest_id,
    guestsCount: Number(row.guests_count),
    checkIn: new Date(row.check_in),
    checkOut: new Date(row.check_out),
    paymentMethod: row.payment_method as PaymentMethod,
    status: row.status as ReservationStatus,
  };
}

export class PostgresReservationRepository implements IReservationRepository {
  async create(reservation: Reservation): Promise<Reservation> {
    const result = await pool.query<ReservationRow>(
      `INSERT INTO reservations (
         id, room_id, guest_id, guests_count, check_in, check_out, payment_method, status
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, room_id, guest_id, guests_count, check_in, check_out, payment_method, status`,
      [
        reservation.id,
        reservation.roomId,
        reservation.guestId,
        reservation.guestsCount,
        reservation.checkIn.toISOString(),
        reservation.checkOut.toISOString(),
        reservation.paymentMethod,
        reservation.status,
      ]
    );
    return mapReservation(result.rows[0]);
  }

  async findAll(): Promise<Reservation[]> {
    const result = await pool.query<ReservationRow>(
      `SELECT id, room_id, guest_id, guests_count, check_in, check_out, payment_method, status
       FROM reservations
       ORDER BY check_in ASC`
    );
    return result.rows.map(mapReservation);
  }

  async findById(id: string): Promise<Reservation | null> {
    const result = await pool.query<ReservationRow>(
      `SELECT id, room_id, guest_id, guests_count, check_in, check_out, payment_method, status
       FROM reservations
       WHERE id = $1`,
      [id]
    );
    return result.rows[0] ? mapReservation(result.rows[0]) : null;
  }

  async findActiveByRoomAndPeriod(
    roomId: string,
    checkIn: Date,
    checkOut: Date
  ): Promise<Reservation[]> {
    const result = await pool.query<ReservationRow>(
      `SELECT id, room_id, guest_id, guests_count, check_in, check_out, payment_method, status
       FROM reservations
       WHERE room_id = $1
         AND status = 'ACTIVE'
         AND check_in < $3
         AND check_out > $2`,
      [roomId, checkIn.toISOString(), checkOut.toISOString()]
    );
    return result.rows.map(mapReservation);
  }

  async update(reservation: Reservation): Promise<Reservation> {
    const result = await pool.query<ReservationRow>(
      `UPDATE reservations
       SET room_id = $2,
           guest_id = $3,
           guests_count = $4,
           check_in = $5,
           check_out = $6,
           payment_method = $7,
           status = $8
       WHERE id = $1
       RETURNING id, room_id, guest_id, guests_count, check_in, check_out, payment_method, status`,
      [
        reservation.id,
        reservation.roomId,
        reservation.guestId,
        reservation.guestsCount,
        reservation.checkIn.toISOString(),
        reservation.checkOut.toISOString(),
        reservation.paymentMethod,
        reservation.status,
      ]
    );
    return mapReservation(result.rows[0]);
  }
}