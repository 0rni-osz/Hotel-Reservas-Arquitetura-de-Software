import express from 'express';
import { GuestService } from './application/services/GuestService';
import { ReservationService } from './application/services/ReservationService';
import { RoomService } from './application/services/RoomService';
import { initDatabase } from './infrastructure/database/postgres';
import { PostgresGuestRepository } from './infrastructure/repositories/PostgresGuestRepository';
import { PostgresReservationRepository } from './infrastructure/repositories/PostgresReservationRepository';
import { PostgresRoomRepository } from './infrastructure/repositories/PostgresRoomRepository';
import { GuestController } from './presentation/controllers/GuestController';
import { ReservationController } from './presentation/controllers/ReservationController';
import { RoomController } from './presentation/controllers/RoomController';
import { createRoutes } from './presentation/routes';

async function start(): Promise<void> {
  await initDatabase();

  const app = express();
  app.use(express.json());

  // Repositórios concretos com PostgreSQL (atrás das interfaces do domínio)
  const roomRepository = new PostgresRoomRepository();
  const guestRepository = new PostgresGuestRepository();
  const reservationRepository = new PostgresReservationRepository();

  // Serviços (injeção de dependência via construtor)
  const roomService = new RoomService(roomRepository);
  const guestService = new GuestService(guestRepository);
  const reservationService = new ReservationService(
    reservationRepository,
    roomRepository,
    guestRepository
  );

  // Controllers e rotas
  const roomController = new RoomController(roomService);
  const guestController = new GuestController(guestService);
  const reservationController = new ReservationController(reservationService);

  app.use(createRoutes(roomController, guestController, reservationController));

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});