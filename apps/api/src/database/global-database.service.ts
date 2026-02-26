import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from '@nestjs/common';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import { PrismaClient } from '../../../../packages/database/generated/global-client';

/**
 * GlobalDatabaseService
 * Connects to the SaaS core database (globalwebify_core)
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
        await (this as any).$connect();
        this.logger.log('✅ Connected to Global Database (globalwebify_core)');
    }

    async onModuleDestroy() {
        await (this as any).$disconnect();
        this.logger.log('Disconnected from Global Database');
    }
}
