import 'dotenv/config';
import pg from 'pg';

export const { Pool } = pg;

export const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});