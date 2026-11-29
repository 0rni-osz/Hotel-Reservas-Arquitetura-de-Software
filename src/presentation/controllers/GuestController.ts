import { Request, Response } from 'express';
import { GuestService } from '../../application/services/GuestService';

export class GuestController {
  constructor(private readonly guestService: GuestService) {}

  async create(req: Request, res: Response): Promise<Response> {
    try {
      const { name, document } = req.body;
      const guest = await this.guestService.create({
        name: String(name),
        document: String(document),
      });
      return res.status(201).json(guest);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected error';
      return res.status(400).json({ error: message });
    }
  }

  async list(_req: Request, res: Response): Promise<Response> {
    try {
      const guests = await this.guestService.list();
      return res.status(200).json(guests);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unexpected error';
      return res.status(500).json({ error: message });
    }
  }
}