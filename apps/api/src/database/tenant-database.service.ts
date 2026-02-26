import { Injectable, Logger, Scope } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

interface TenantConfig {
    dbName: string;
    dbHost: string;
    dbPort: number;
}

/**
 * TenantDatabaseService
 * Manages dynamic Prisma connections for each hospital (tenant)
 * Each tenant has their own isolated PostgreSQL database
 * Connections are pooled and reused by tenant slug
 */
@Injectable()
export class TenantDatabaseService {
    private readonly logger = new Logger(TenantDatabaseService.name);
    private readonly clients = new Map<string, PrismaClient>();

    /**
     * Returns a Prisma client connected to the specific tenant's database.
     * Creates and caches a new connection if one doesn't exist.
     */
    async getClient(tenant: TenantConfig): Promise<PrismaClient> {
        const key = tenant.dbName;

        if (this.clients.has(key)) {
            return this.clients.get(key)!;
        }

        const dbUser = process.env.TENANT_DB_USER || 'postgres';
        const dbPass = process.env.TENANT_DB_PASS || 'password';
        const dbHost = tenant.dbHost || process.env.TENANT_DB_HOST || 'localhost';
        const dbPort = tenant.dbPort || parseInt(process.env.TENANT_DB_PORT || '5432');
        const dbName = tenant.dbName;

        const databaseUrl = `postgresql://${dbUser}:${dbPass}@${dbHost}:${dbPort}/${dbName}`;

        const client = new PrismaClient({
            datasources: { db: { url: databaseUrl } },
            log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
        });

        await client.$connect();
        this.clients.set(key, client);
        this.logger.log(`✅ Connected to tenant database: ${dbName}`);

        return client;
    }

    /**
     * Provisions a new database for a freshly created tenant.
     * Applies all Prisma tenant migrations.
     */
    async provisionTenantDatabase(dbName: string): Promise<void> {
        this.logger.log(`Provisioning new tenant database: ${dbName}`);
        // This would run: prisma migrate deploy on the new DB
        // Implementation depends on deployment strategy
        // For MVP: execute raw SQL migration files
    }

    /**
     * Cleanly disconnects all tenant database clients (for graceful shutdown)
     */
    async disconnectAll(): Promise<void> {
        const disconnections = Array.from(this.clients.values()).map((client) =>
            client.$disconnect(),
        );
        await Promise.all(disconnections);
        this.clients.clear();
        this.logger.log('All tenant database connections closed');
    }
}
