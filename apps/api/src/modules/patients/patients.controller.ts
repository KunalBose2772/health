import {
    Controller, Get, Post, Put, Delete, Body, Param, Query,
    UseGuards, HttpCode, HttpStatus, Req, ParseUUIDPipe
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { PatientQueryDto } from './dto/patient-query.dto';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { TenantContext, CurrentUser } from '../../common/decorators/user.decorator';
import { Request } from 'express';

@ApiTags('Patients')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('patients')
export class PatientsController {
    constructor(private readonly patientsService: PatientsService) { }

    /**
     * POST /api/v1/patients
     * Register a new patient
     */
    @Post()
    @HttpCode(HttpStatus.CREATED)
    @ApiOperation({ summary: 'Register a new patient' })
    @ApiResponse({ status: 201, description: 'Patient registered successfully' })
    async create(@Body() dto: CreatePatientDto, @TenantContext() tenant: any) {
        return this.patientsService.create(tenant, dto);
    }

    /**
     * GET /api/v1/patients
     * List patients with search and pagination
     */
    @Get()
    @ApiOperation({ summary: 'List all patients with search and pagination' })
    async findAll(@Query() query: PatientQueryDto, @TenantContext() tenant: any) {
        return this.patientsService.findAll(tenant, query);
    }

    /**
     * GET /api/v1/patients/:id
     * Get patient profile with recent visits and appointments
     */
    @Get(':id')
    @ApiOperation({ summary: 'Get patient profile' })
    async findOne(@Param('id', ParseUUIDPipe) id: string, @TenantContext() tenant: any) {
        return this.patientsService.findOne(tenant, id);
    }

    /**
     * PUT /api/v1/patients/:id
     * Update patient demographics
     */
    @Put(':id')
    @ApiOperation({ summary: 'Update patient information' })
    async update(
        @Param('id', ParseUUIDPipe) id: string,
        @Body() dto: UpdatePatientDto,
        @TenantContext() tenant: any,
    ) {
        return this.patientsService.update(tenant, id, dto);
    }

    /**
     * DELETE /api/v1/patients/:id
     * Soft-delete patient record
     */
    @Delete(':id')
    @Roles('admin')
    @ApiOperation({ summary: 'Soft-delete patient record (admin only)' })
    async remove(@Param('id', ParseUUIDPipe) id: string, @TenantContext() tenant: any) {
        return this.patientsService.remove(tenant, id);
    }

    /**
     * GET /api/v1/patients/:id/visits
     * Patient visit history
     */
    @Get(':id/visits')
    @ApiOperation({ summary: 'Get patient visit history' })
    async getVisits(
        @Param('id', ParseUUIDPipe) id: string,
        @Query('page') page: number,
        @Query('limit') limit: number,
        @TenantContext() tenant: any,
    ) {
        return this.patientsService.getPatientVisits(tenant, id, page, limit);
    }

    /**
     * GET /api/v1/patients/:id/invoices
     * Patient billing history
     */
    @Get(':id/invoices')
    @ApiOperation({ summary: 'Get patient invoices' })
    async getInvoices(
        @Param('id', ParseUUIDPipe) id: string,
        @TenantContext() tenant: any,
    ) {
        return this.patientsService.getPatientInvoices(tenant, id);
    }
}
