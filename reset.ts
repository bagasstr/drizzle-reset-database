import { db } from '../client' // client drizzle db/client.ts
import { sql } from 'drizzle-orm'

async function clearDatabase() {
  console.log('🗑️ Resetting database schema (dropping public & drizzle)...')
  try {
    // Hapus dan buat ulang schema public (menghapus semua tabel data)
    await db.execute(sql`DROP SCHEMA public CASCADE;`)
    await db.execute(sql`CREATE SCHEMA public;`)

    // Hapus schema drizzle jika ada (menghapus riwayat migrasi Drizzle)
    await db.execute(sql`DROP SCHEMA IF EXISTS drizzle CASCADE;`)

    console.log('✨ Database schema reset successfully!')
    process.exit(0)
  } catch (error) {
    console.error('❌ Failed to reset database:', error)
    process.exit(1)
  }
}

clearDatabase()
