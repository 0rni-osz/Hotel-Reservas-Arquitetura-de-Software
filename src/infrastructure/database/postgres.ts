import { Pool } from 'pg';

const connectionString =
  process.env.DATABASE_URL ||
  'postgresql://hotel_user:hotel_password@localhost:5432/hotel_reservation';

export const pool = new Pool({
  connectionString,
});

export async function initDatabase(): Promise<void> {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS rooms (
      id TEXT PRIMARY KEY,
      number TEXT NOT NULL UNIQUE,
      capacity INTEGER NOT NULL,
      daily_rate NUMERIC(10, 2) NOT NULL
    );

    CREATE TABLE IF NOT EXISTS guests (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      document TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS reservations (
      id TEXT PRIMARY KEY,
      room_id TEXT NOT NULL REFERENCES rooms(id),
      guest_id TEXT NOT NULL REFERENCES guests(id),
      guests_count INTEGER NOT NULL,
      check_in TIMESTAMPTZ NOT NULL,
      check_out TIMESTAMPTZ NOT NULL,
      payment_method TEXT NOT NULL,
      status TEXT NOT NULL
    );
  `);
}