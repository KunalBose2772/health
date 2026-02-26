import { Injectable, Logger } from '@nestjs/common';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { PrismaClient } from '../../../../packages/database/generated/tenant-client';

interface TenantConfig {
    dbName: string;
    dbHost: string;
    dbPort: number;
}

/**
 * TenantDatabaseService
 * Manages dynamic Prisma connections for each hospital (tenant) - MySQL
 */
@Injectable()
export class TenantDatabaseService {
    private readonly logger = new Logger(TenantDatabaseService.name);
    private readonly clients = new Map<string, any>();

    async getClient(tenant: TenantConfig): Promise<any> {
        const key = tenant.dbName;

        if (this.clients.has(key)) {
            return this.clients.get(key)!;
        }

        const dbUser = process.env.TENANT_DB_USER || 'root';
        const dbPass = process.env.TENANT_DB_PASS || '';
        const dbHost = tenant.dbHost || process.env.TENANT_DB_HOST || 'localhost';
        const dbPort = tenant.dbPort || parseInt(process.env.TENANT_DB_PORT || '3306');
        const dbName = tenant.dbName;

        const passSegment = dbPass ? `:${dbPass}` : '';
        const databaseUrl = `mysql://${dbUser}${passSegment}@${dbHost}:${dbPort}/${dbName}`;

        const client = new PrismaClient({
            datasources: { db: { url: databaseUrl } },
            log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error'],
        });

        await client.$connect();
        this.clients.set(key, client);
        this.logger.log(`✅ Connected to tenant database: ${dbName}`);

        return client;
    }

    async provisionTenantDatabase(_dbName: string): Promise<void> {
        this.logger.log(`Provisioning new tenant database: ${_dbName}`);
    }

    async disconnectAll(): Promise<void> {
        const disconnections = Array.from(this.clients.values()).map((client: any) =>
            client.$disconnect(),
        );
        await Promise.all(disconnections);
        this.clients.clear();
        this.logger.log('All tenant database connections closed');
    }
}
