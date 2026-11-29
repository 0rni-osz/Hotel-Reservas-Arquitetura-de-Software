import { Guest } from '../entities/Guest';

export interface IGuestRepository {
  create(guest: Guest): Promise<Guest>;
  findAll(): Promise<Guest[]>;
  findById(id: string): Promise<Guest | null>;
  findByDocument(document: string): Promise<Guest | null>;
}