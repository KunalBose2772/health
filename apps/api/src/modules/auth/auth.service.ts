import {
    Injectable,
    UnauthorizedException,
    BadRequestException,
    NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as argon2 from 'argon2';
import { TenantDatabaseService } from '../../database/tenant-database.service';
import { GlobalDatabaseService } from '../../database/global-database.service';
import { LoginDto } from './dto/login.dto';
import { ForgotPasswordDto } from './dto/forgot-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
        private readonly tenantDb: TenantDatabaseService,
        private readonly globalDb: GlobalDatabaseService,
    ) { }

    // ─── TENANT USER LOGIN ───────────────────────────────────────────
    async loginTenantUser(loginDto: LoginDto, tenantConfig: any) {
        const db = await this.tenantDb.getClient(tenantConfig);

        const user = await db.user.findUnique({
            where: { email: loginDto.email },
            include: { role: true },
        });

        if (!user || !user.isActive) {
            throw new UnauthorizedException('Invalid credentials or account disabled.');
        }

        const isPasswordValid = await argon2.verify(user.passwordHash, loginDto.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials.');
        }

        // Update last login
        await db.user.update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() },
        });

        const tokens = this.generateTokens({
            sub: user.id,
            email: user.email,
            role: user.role.name,
            tenantSlug: tenantConfig.slug,
            tenantId: tenantConfig.id,
        });

        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role.name,
                permissions: user.role.permissions,
                isDoctor: user.isDoctor,
                avatarUrl: user.avatarUrl,
            },
            ...tokens,
        };
    }

    // ─── SUPER ADMIN LOGIN ──────────────────────────────────────────
    async loginSuperAdmin(loginDto: LoginDto) {
        const admin = await (this.globalDb as any).superAdminUser.findUnique({
            where: { email: loginDto.email },
        });

        if (!admin || !admin.isActive) {
            throw new UnauthorizedException('Invalid credentials or account disabled.');
        }

        const isPasswordValid = await argon2.verify(admin.passwordHash, loginDto.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials.');
        }

        await (this.globalDb as any).superAdminUser.update({
            where: { id: admin.id },
            data: { lastLoginAt: new Date() },
        });

        const tokens = this.generateTokens({
            sub: admin.id,
            email: admin.email,
            role: admin.role,
            isSuperAdmin: true,
        });

        return {
            user: {
                id: admin.id,
                name: admin.name,
                email: admin.email,
                role: admin.role,
            },
            ...tokens,
        };
    }

    // ─── TOKEN GENERATION ───────────────────────────────────────────
    generateTokens(payload: Record<string, any>) {
        const accessToken = this.jwtService.sign(payload, {
            expiresIn: this.configService.get('JWT_EXPIRY', '15m'),
        });

        const refreshToken = this.jwtService.sign(payload, {
            secret: this.configService.get('JWT_REFRESH_SECRET'),
            expiresIn: this.configService.get('JWT_REFRESH_EXPIRY', '7d'),
        });

        return { accessToken, refreshToken };
    }

    // ─── REFRESH TOKEN ──────────────────────────────────────────────
    async refreshTokens(refreshToken: string) {
        try {
            const payload = this.jwtService.verify(refreshToken, {
                secret: this.configService.get('JWT_REFRESH_SECRET'),
            });

            const { iat, exp, ...cleanPayload } = payload;
            return this.generateTokens(cleanPayload);
        } catch {
            throw new UnauthorizedException('Invalid or expired refresh token.');
        }
    }

    // ─── HASH PASSWORD ──────────────────────────────────────────────
    async hashPassword(password: string): Promise<string> {
        return argon2.hash(password, {
            type: argon2.argon2id,
            memoryCost: 65536,
            timeCost: 3,
            parallelism: 4,
        });
    }
}
