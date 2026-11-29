import { Room } from '../../domain/entities/Room';
import { IRoomRepository } from '../../domain/repositories/IRoomRepository';
import { pool } from '../database/postgres';

interface RoomRow {
  id: string;
  number: string;
  capacity: number;
  daily_rate: string | number;
}

function mapRoom(row: RoomRow): Room {
  return {
    id: row.id,
    number: row.number,
    capacity: Number(row.capacity),
    dailyRate: Number(row.daily_rate),
  };
}

export class PostgresRoomRepository implements IRoomRepository {
  async create(room: Room): Promise<Room> {
    const result = await pool.query<RoomRow>(
      `INSERT INTO rooms (id, number, capacity, daily_rate)
       VALUES ($1, $2, $3, $4)
       RETURNING id, number, capacity, daily_rate`,
      [room.id, room.number, room.capacity, room.dailyRate]
    );
    return mapRoom(result.rows[0]);
  }

  async findAll(): Promise<Room[]> {
    const result = await pool.query<RoomRow>(
      `SELECT id, number, capacity, daily_rate FROM rooms ORDER BY number ASC`
    );
    return result.rows.map(mapRoom);
  }

  async findById(id: string): Promise<Room | null> {
    const result = await pool.query<RoomRow>(
      `SELECT id, number, capacity, daily_rate FROM rooms WHERE id = $1`,
      [id]
    );
    return result.rows[0] ? mapRoom(result.rows[0]) : null;
  }

  async findByNumber(number: string): Promise<Room | null> {
    const result = await pool.query<RoomRow>(
      `SELECT id, number, capacity, daily_rate FROM rooms WHERE number = $1`,
      [number]
    );
    return result.rows[0] ? mapRoom(result.rows[0]) : null;
  }
}