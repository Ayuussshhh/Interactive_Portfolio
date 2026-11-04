import { neon } from '@neondatabase/serverless'

// Initialize Neon database connection
export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not defined in environment variables')
  }
  
  const sql = neon(process.env.DATABASE_URL)
  return sql
}

// Initialize database table (run this once)
export async function initDatabase() {
  const sql = getDb()
  
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `
    console.log('Database table created successfully')
  } catch (error) {
    console.error('Error creating table:', error)
    throw error
  }
}
