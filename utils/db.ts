import { neon } from '@neondatabase/serverless';

let neonClient: ReturnType<typeof neon> | null = null;

export function getDb() {
  if (!neonClient) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error('DATABASE_URL is not set');
    }
    neonClient = neon(connectionString);
  }
  return neonClient;
}


