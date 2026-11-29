import { randomUUID } from 'node:crypto';
import { Guest } from '../../domain/entities/Guest';
import { IGuestRepository } from '../../domain/repositories/IGuestRepository';

export interface CreateGuestInput {
  name: string;
  document: string;
}

export class GuestService {
  constructor(private readonly guestRepository: IGuestRepository) {}

  async create(input: CreateGuestInput): Promise<Guest> {
    const existing = await this.guestRepository.findByDocument(input.document);
    if (existing) {
      throw new Error(`Guest with document "${input.document}" already exists`);
    }

    const guest: Guest = {
      id: randomUUID(),
      name: input.name,
      document: input.document,
    };

    return this.guestRepository.create(guest);
  }

  async list(): Promise<Guest[]> {
    return this.guestRepository.findAll();
  }
}