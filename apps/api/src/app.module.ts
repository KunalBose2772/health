import { Module, MiddlewareConsumer, NestModule, RequestMethod } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerGuard } from '@nestjs/throttler';

// Core modules
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';

// Middleware
import { TenantResolverMiddleware } from './common/middleware/tenant-resolver.middleware';

// Feature modules
import { PatientsModule } from './modules/patients/patients.module';
import { AppointmentsModule } from './modules/appointments/appointments.module';
import { OpdModule } from './modules/opd/opd.module';
import { IpdModule } from './modules/ipd/ipd.module';
import { LaboratoryModule } from './modules/laboratory/laboratory.module';
import { PharmacyModule } from './modules/pharmacy/pharmacy.module';
import { BillingModule } from './modules/billing/billing.module';
import { HrModule } from './modules/hr/hr.module';
import { ReportsModule } from './modules/reports/reports.module';
import { CmsModule } from './modules/cms/cms.module';
import { SuperAdminModule } from './modules/super-admin/super-admin.module';
import { UsersModule } from './modules/users/users.module';
import { DepartmentsModule } from './modules/departments/departments.module';

@Module({
    imports: [
        // Config
        ConfigModule.forRoot({
            isGlobal: true,
            envFilePath: ['../../.env', '.env'],
        }),

        // Rate Limiting (100 req/min per IP)
        ThrottlerModule.forRoot([
            {
                ttl: 60000, // 1 minute
                limit: 100,
            },
        ]),

        // Database
        DatabaseModule,

        // Auth
        AuthModule,

        // Hospital Modules
        UsersModule,
        DepartmentsModule,
        PatientsModule,
        AppointmentsModule,
        OpdModule,
        IpdModule,
        LaboratoryModule,
        PharmacyModule,
        BillingModule,
        HrModule,
        ReportsModule,
        CmsModule,

        // SaaS Super Admin
        SuperAdminModule,
    ],
    providers: [
        {
            provide: APP_GUARD,
            useClass: ThrottlerGuard,
        },
    ],
})
export class AppModule implements NestModule {
    configure(consumer: MiddlewareConsumer) {
        // Tenant resolver runs on all routes except super admin
        consumer
            .apply(TenantResolverMiddleware)
            .exclude(
                { path: 'api/v1/super/(.*)', method: RequestMethod.ALL },
                { path: 'api/v1/auth/super/(.*)', method: RequestMethod.ALL },
                { path: 'api/docs(.*)', method: RequestMethod.ALL },
            )
            .forRoutes('*');
    }
}
