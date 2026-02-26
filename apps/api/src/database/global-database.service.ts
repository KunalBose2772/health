import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

/**
 * GlobalDatabaseService
 * Connects to the SaaS core database (globalwebify_core)
 * Contains: tenants, plans, subscriptions, super_admin_users, etc.
 */
@Injectable()
export class GlobalDatabaseService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    private readonly logger = new Logger(GlobalDatabaseService.name);

    constructor() {
        super({
            log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
        });
    }

    async onModuleInit() {
        await this.$connect();
        this.logger.log('✅ Connected to Global Database (globalwebify_core)');
    }

    async onModuleDestroy() {
        await this.$disconnect();
        this.logger.log('Disconnected from Global Database');
    }
}
