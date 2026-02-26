import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { GlobalDatabaseService } from './global-database.service';
import { TenantDatabaseService } from './tenant-database.service';

@Global()
@Module({
    imports: [ConfigModule],
    providers: [GlobalDatabaseService, TenantDatabaseService],
    exports: [GlobalDatabaseService, TenantDatabaseService],
})
export class DatabaseModule { }
