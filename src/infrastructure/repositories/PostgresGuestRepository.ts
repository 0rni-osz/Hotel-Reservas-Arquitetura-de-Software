import { Guest } from '../../domain/entities/Guest';
import { IGuestRepository } from '../../domain/repositories/IGuestRepository';
import { pool } from '../database/postgres';

interface GuestRow {
  id: string;
  name: string;
  document: string;
}

function mapGuest(row: GuestRow): Guest {
  return {
    id: row.id,
    name: row.name,
    document: row.document,
  };
}

export class PostgresGuestRepository implements IGuestRepository {
  async create(guest: Guest): Promise<Guest> {
    const result = await pool.query<GuestRow>(
      `INSERT INTO guests (id, name, document)
       VALUES ($1, $2, $3)
       RETURNING id, name, document`,
      [guest.id, guest.name, guest.document]
    );
    return mapGuest(result.rows[0]);
  }

  async findAll(): Promise<Guest[]> {
    const result = await pool.query<GuestRow>(
      `SELECT id, name, document FROM guests ORDER BY name ASC`
    );
    return result.rows.map(mapGuest);
  }

  async findById(id: string): Promise<Guest | null> {
    const result = await pool.query<GuestRow>(
      `SELECT id, name, document FROM guests WHERE id = $1`,
      [id]
    );
    return result.rows[0] ? mapGuest(result.rows[0]) : null;
  }

  async findByDocument(document: string): Promise<Guest | null> {
    const result = await pool.query<GuestRow>(
      `SELECT id, name, document FROM guests WHERE document = $1`,
      [document]
    );
    return result.rows[0] ? mapGuest(result.rows[0]) : null;
  }
}