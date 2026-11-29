import { Router } from 'express';
import { GuestController } from './controllers/GuestController';
import { ReservationController } from './controllers/ReservationController';
import { RoomController } from './controllers/RoomController';

export function createRoutes(
  roomController: RoomController,
  guestController: GuestController,
  reservationController: ReservationController
): Router {
  const router = Router();

  // Quartos
  router.post('/rooms', (req, res) => roomController.create(req, res));
  router.get('/rooms', (req, res) => roomController.list(req, res));

  // Hóspedes
  router.post('/guests', (req, res) => guestController.create(req, res));
  router.get('/guests', (req, res) => guestController.list(req, res));

  // Reservas
  router.post('/reservations', (req, res) => reservationController.create(req, res));
  router.get('/reservations', (req, res) => reservationController.list(req, res));
  router.patch('/reservations/:id/cancel', (req, res) => reservationController.cancel(req, res));

  return router;
}