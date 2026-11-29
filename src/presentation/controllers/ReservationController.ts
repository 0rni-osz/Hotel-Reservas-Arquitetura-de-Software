import { Request, Response } from 'express';
import { PaymentMethod } from '../../domain/entities/Reservation';
import { ReservationService } from '../../application/services/ReservationService';

export class ReservationController {
  constructor(private readonly reservationService: ReservationService) {}

  async create(req: Request, res: Response): Promise<Response> {
    try {
      const { roomId, guestId, guestsCount, checkIn, checkOut, paymentMethod } = req.body;

      const reservation = await this.reservationService.create({
        roomId: String(roomId),
        guestId: String(guestId),
        guestsCount: Number(guestsCount),
        checkIn: new Date(checkIn),
        checkOut: new Date(checkOut),
        paymentMethod: paymentMethod as PaymentMethod,
      });

      return res.status(201).json(reservation);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected error';
      return res.status(400).json({ error: message });
    }
  }

  async list(_req: Request, res: Response): Promise<Response> {
    try {
      const reservations = await this.reservationService.list();
      return res.status(200).json(reservations);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected error';
      return res.status(500).json({ error: message });
    }
  }

  async cancel(req: Request, res: Response): Promise<Response> {
    try {
      const id = String(req.params.id);
      const reservation = await this.reservationService.cancel(id);
      return res.status(200).json(reservation);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected error';
      return res.status(400).json({ error: message });
    }
  }
}