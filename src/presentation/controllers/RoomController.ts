import { Request, Response } from 'express';
import { RoomService } from '../../application/services/RoomService';

export class RoomController {
  constructor(private readonly roomService: RoomService) {}

  async create(req: Request, res: Response): Promise<Response> {
    try {
      const { number, capacity, dailyRate } = req.body;
      const room = await this.roomService.create({
        number: String(number),
        capacity: Number(capacity),
        dailyRate: Number(dailyRate),
      });
      return res.status(201).json(room);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected error';
      return res.status(400).json({ error: message });
    }
  }

  async list(_req: Request, res: Response): Promise<Response> {
    try {
      const rooms = await this.roomService.list();
      return res.status(200).json(rooms);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected error';
      return res.status(500).json({ error: message });
    }
  }
}