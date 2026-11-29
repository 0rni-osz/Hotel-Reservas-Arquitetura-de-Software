import { Room } from '../entities/Room';

export interface IRoomRepository {
  create(room: Room): Promise<Room>;
  findAll(): Promise<Room[]>;
  findById(id: string): Promise<Room | null>;
  findByNumber(number: string): Promise<Room | null>;
}