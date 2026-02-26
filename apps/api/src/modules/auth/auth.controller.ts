import {
    Controller, Post, Body, Req, HttpCode, HttpStatus, UseGuards
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { Public } from '../../common/decorators/public.decorator';
import { TenantContext } from '../../common/decorators/user.decorator';
import { Request } from 'express';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    /**
     * POST /api/v1/auth/login
     * Hospital staff login (tenant-scoped)
     */
    @Public()
    @Post('login')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Login as hospital staff' })
    @ApiResponse({ status: 200, description: 'Returns access + refresh tokens' })
    @ApiResponse({ status: 401, description: 'Invalid credentials' })
    async login(@Body() loginDto: LoginDto, @Req() req: Request) {
        if (!req.tenant) {
            return { message: 'Tenant context required. Provide X-Tenant-Slug header.' };
        }
        return this.authService.loginTenantUser(loginDto, req.tenant);
    }

    /**
     * POST /api/v1/auth/super/login
     * Super admin login (global scope)
     */
    @Public()
    @Post('super/login')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Login as super admin (Global Webify HQ)' })
    async superAdminLogin(@Body() loginDto: LoginDto) {
        return this.authService.loginSuperAdmin(loginDto);
    }

    /**
     * POST /api/v1/auth/refresh
     * Refresh access token using refresh token
     */
    @Public()
    @Post('refresh')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Refresh access token' })
    async refresh(@Body() dto: RefreshTokenDto) {
        return this.authService.refreshTokens(dto.refreshToken);
    }

    /**
     * POST /api/v1/auth/logout
     * Client should discard tokens (stateless JWT)
     */
    @Post('logout')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({ summary: 'Logout (client discards tokens)' })
    async logout() {
        return { message: 'Logged out successfully.' };
    }
}
