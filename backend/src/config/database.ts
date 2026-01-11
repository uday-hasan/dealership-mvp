/**
 * Database Configuration
 * 
 * This module initializes and exports a singleton instance of Prisma Client.
 * The singleton pattern ensures that only one instance of Prisma Client exists
 * throughout the application lifecycle, which is important for connection pooling
 * and preventing resource exhaustion.
 * 
 * @module database
 */

import { PrismaClient } from '@prisma/client';

/**
 * PrismaClient is attached to the `global` object in development to prevent
 * exhausting your database connection limit during hot reloads in development.
 * 
 * In production, a new PrismaClient instance is created for each server start.
 * In development, we reuse the same instance across hot reloads to avoid
 * creating multiple instances.
 */
const globalForPrisma = global as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Singleton instance of Prisma Client
 * 
 * Configuration options:
 * - log: Enables query logging in development for debugging purposes
 *   - 'query': Logs all database queries (useful for debugging)
 *   - 'error': Logs all errors
 *   - 'warn': Logs all warnings
 * - errorFormat: Provides more detailed error messages in development
 *   - 'pretty': Formatted, colorful error messages with code snippets
 *   - 'minimal': Compact error messages for production
 */
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
    errorFormat: process.env.NODE_ENV === 'development' ? 'pretty' : 'minimal',
  });

/**
 * In development mode, store the Prisma Client instance on the global object
 * to persist it across hot reloads and prevent multiple instances.
 * 
 * This prevents the following error during development:
 * "Warning: Already 10 Prisma Clients are actively running"
 */
if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

/**
 * Graceful shutdown handler
 * 
 * Ensures that the Prisma Client disconnects cleanly when the application
 * shuts down, preventing hanging database connections.
 * 
 * This is triggered when:
 * - The application exits normally
 * - Process termination signals are received (SIGTERM, SIGINT)
 */
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

/**
 * Export the Prisma Client instance as the default export
 * 
 * Usage examples:
 * ```typescript
 * import prisma from '@/config/database';
 * 
 * // Query example
 * const users = await prisma.user.findMany();
 * 
 * // Transaction example
 * await prisma.$transaction([
 *   prisma.user.create({ data: { name: 'Alice' } }),
 *   prisma.post.create({ data: { title: 'Hello' } })
 * ]);
 * ```
 */
export default prisma;
