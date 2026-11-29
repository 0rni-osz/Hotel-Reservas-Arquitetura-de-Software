import { randomUUID } from 'node:crypto';
import { Room } from '../../domain/entities/Room';
import { IRoomRepository } from '../../domain/repositories/IRoomRepository';

export interface CreateRoomInput {
  number: string;
  capacity: number;
  dailyRate: number;
}

export class RoomService {
  constructor(private readonly roomRepository: IRoomRepository) {}

  async create(input: CreateRoomInput): Promise<Room> {
    const existing = await this.roomRepository.findByNumber(input.number);
    if (existing) {
      throw new Error(`Room number "${input.number}" already exists`);
    }

    if (input.capacity <= 0) {
      throw new Error('Room capacity must be greater than zero');
    }

    if (input.dailyRate <= 0) {
      throw new Error('Daily rate must be greater than zero');
    }

    const room: Room = {
      id: randomUUID(),
      number: input.number,
      capacity: input.capacity,
      dailyRate: input.dailyRate,
    };

    return this.roomRepository.create(room);
  }

  async list(): Promise<Room[]> {
    return this.roomRepository.findAll();
  }
}