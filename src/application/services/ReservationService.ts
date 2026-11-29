import { randomUUID } from 'node:crypto';
import { PaymentMethod, Reservation } from '../../domain/entities/Reservation';
import { IGuestRepository } from '../../domain/repositories/IGuestRepository';
import { IReservationRepository } from '../../domain/repositories/IReservationRepository';
import { IRoomRepository } from '../../domain/repositories/IRoomRepository';

export interface CreateReservationInput {
  roomId: string;
  guestId: string;
  guestsCount: number;
  checkIn: Date;
  checkOut: Date;
  paymentMethod: PaymentMethod;
}

export class ReservationService {
  constructor(
    private readonly reservationRepository: IReservationRepository,
    private readonly roomRepository: IRoomRepository,
    private readonly guestRepository: IGuestRepository
  ) {}

  async create(input: CreateReservationInput): Promise<Reservation> {
    const room = await this.roomRepository.findById(input.roomId);
    if (!room) {
      throw new Error('Room not found');
    }

    const guest = await this.guestRepository.findById(input.guestId);
    if (!guest) {
      throw new Error('Guest not found');
    }

    if (input.guestsCount <= 0 || input.guestsCount > room.capacity) {
      throw new Error(
        `Guests count must be between 1 and ${room.capacity} for room ${room.number}`
      );
    }

    if (input.checkOut <= input.checkIn) {
      throw new Error('Check-out date must be after check-in date');
    }

    const conflicts = await this.reservationRepository.findActiveByRoomAndPeriod(
      input.roomId,
      input.checkIn,
      input.checkOut
    );

    if (conflicts.length > 0) {
      throw new Error(
        `Room ${room.number} is already reserved for the selected dates`
      );
    }

    const reservation: Reservation = {
      id: randomUUID(),
      roomId: input.roomId,
      guestId: input.guestId,
      guestsCount: input.guestsCount,
      checkIn: input.checkIn,
      checkOut: input.checkOut,
      paymentMethod: input.paymentMethod,
      status: 'ACTIVE',
    };

    return this.reservationRepository.create(reservation);
  }

  async list(): Promise<Reservation[]> {
    return this.reservationRepository.findAll();
  }

  async cancel(id: string): Promise<Reservation> {
    const reservation = await this.reservationRepository.findById(id);
    if (!reservation) {
      throw new Error('Reservation not found');
    }

    if (reservation.status === 'CANCELLED') {
      throw new Error('Reservation is already cancelled');
    }

    const updated: Reservation = {
      ...reservation,
      status: 'CANCELLED',
    };

    return this.reservationRepository.update(updated);
  }
}