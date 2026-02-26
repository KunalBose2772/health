import { Injectable, NestMiddleware, NotFoundException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { GlobalDatabaseService } from '../../database/global-database.service';

// Extends Express Request to carry tenant context
declare global {
    namespace Express {
        interface Request {
            tenant?: {
                id: string;
                slug: string;
                name: string;
                dbName: string;
                dbHost: string;
                dbPort: number;
                features: Record<string, any>;
                settings: Record<string, any>;
                status: string;
                planId: string | null;
            };
        }
    }
}

@Injectable()
export class TenantResolverMiddleware implements NestMiddleware {
    constructor(private readonly globalDb: GlobalDatabaseService) { }

    async use(req: Request, res: Response, next: NextFunction) {
        // Strategy 1: Read from X-Tenant-Slug header (for API clients / mobile apps)
        let slug = req.headers['x-tenant-slug'] as string;

        // Strategy 2: Read from subdomain (for browser clients)
        if (!slug) {
            const host = req.hostname; // e.g. apollo-hospitals.globalwebify.com
            const baseDomain = process.env.TENANT_BASE_DOMAIN || 'globalwebify.com';
            if (host.endsWith(`.${baseDomain}`)) {
                slug = host.replace(`.${baseDomain}`, '');
            }
        }

        if (!slug || slug === 'app' || slug === 'www') {
            // This is the super admin panel or marketing site — no tenant context needed
            return next();
        }

        // Look up tenant in global database
        const tenant = await (this.globalDb as any).tenant.findUnique({
            where: { slug },
            select: {
                id: true,
                slug: true,
                name: true,
                dbName: true,
                dbHost: true,
                dbPort: true,
                features: true,
                settings: true,
                status: true,
                planId: true,
            },
        });

        if (!tenant) {
            throw new NotFoundException(`Hospital "${slug}" not found.`);
        }

        if (tenant.status === 'SUSPENDED') {
            return res.status(403).json({
                statusCode: 403,
                message: 'This hospital account has been suspended. Please contact support.',
            });
        }

        // Attach tenant context to request
        req.tenant = tenant as any;

        next();
    }
}
