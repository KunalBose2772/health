import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { AuditLogInterceptor } from './common/interceptors/audit-log.interceptor';

async function bootstrap() {
    const logger = new Logger('Bootstrap');
    const app = await NestFactory.create(AppModule, {
        logger: ['error', 'warn', 'debug', 'log', 'verbose'],
    });

    const configService = app.get(ConfigService);

    // Security
    app.use(helmet());
    app.enableCors({
        origin: (origin, callback) => {
            // Allow requests from known domains + tenant subdomains
            const allowedOrigins = [
                configService.get('FRONTEND_URL'),
                /\.globalwebify\.com$/,
            ];
            if (!origin || allowedOrigins.some((o) => (typeof o === 'string' ? o === origin : o.test(origin)))) {
                callback(null, true);
            } else {
                callback(new Error('Not allowed by CORS'));
            }
        },
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Authorization', 'Content-Type', 'X-Tenant-Slug'],
    });

    // Global prefix
    app.setGlobalPrefix('api/v1');

    // Validation
    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
            transformOptions: { enableImplicitConversion: true },
        }),
    );

    // Global filters & interceptors
    app.useGlobalFilters(new HttpExceptionFilter());
    // app.useGlobalInterceptors(new AuditLogInterceptor());

    // Swagger API Docs
    if (configService.get('NODE_ENV') !== 'production') {
        const config = new DocumentBuilder()
            .setTitle('Global Webify HMS API')
            .setDescription('Pan-India SaaS Hospital Management System REST API')
            .setVersion('1.0')
            .addBearerAuth()
            .addTag('Auth', 'Authentication endpoints')
            .addTag('Patients', 'Patient EMR management')
            .addTag('Appointments', 'Appointment & queue management')
            .addTag('OPD', 'Out-patient department')
            .addTag('IPD', 'In-patient department')
            .addTag('Laboratory', 'Lab orders & reports')
            .addTag('Pharmacy', 'Pharmacy & inventory')
            .addTag('Billing', 'Invoices & payments')
            .addTag('HR', 'Staff & attendance')
            .addTag('Reports', 'Analytics & reports')
            .addTag('Super Admin', 'SaaS platform management')
            .build();
        const document = SwaggerModule.createDocument(app, config);
        SwaggerModule.setup('api/docs', app, document, {
            swaggerOptions: { persistAuthorization: true },
        });
        logger.log(`Swagger docs available at: http://localhost:${configService.get('APP_PORT') || 3001}/api/docs`);
    }

    const port = configService.get<number>('APP_PORT', 3001);
    await app.listen(port);
    logger.log(`🏥 Global Webify HMS API running on port ${port}`);
}

bootstrap();
