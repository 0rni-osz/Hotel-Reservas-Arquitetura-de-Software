import { Reservation } from '../entities/Reservation';

export interface IReservationRepository {
  create(reservation: Reservation): Promise<Reservation>;
  findAll(): Promise<Reservation[]>;
  findById(id: string): Promise<Reservation | null>;
  findActiveByRoomAndPeriod(
    roomId: string,
    checkIn: Date,
    checkOut: Date
  ): Promise<Reservation[]>;
  update(reservation: Reservation): Promise<Reservation>;
}