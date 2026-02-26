import {
    Injectable,
    NotFoundException,
    ConflictException,
    BadRequestException,
} from '@nestjs/common';
import { TenantDatabaseService } from '../../database/tenant-database.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { PatientQueryDto } from './dto/patient-query.dto';

@Injectable()
export class PatientsService {
    constructor(private readonly tenantDb: TenantDatabaseService) { }

    // ─── GENERATE UNIQUE PATIENT ID ──────────────────────────────────
    private async generatePatientUid(db: any): Promise<string> {
        const year = new Date().getFullYear();
        const count = await db.patient.count({
            where: {
                patientUid: { startsWith: `GW-${year}-` },
            },
        });
        const sequence = String(count + 1).padStart(6, '0');
        return `GW-${year}-${sequence}`;
    }

    // ─── CREATE PATIENT ───────────────────────────────────────────────
    async create(tenant: any, createPatientDto: CreatePatientDto) {
        const db = await this.tenantDb.getClient(tenant);

        // Check phone uniqueness (soft-deleted patients don't block)
        const existing = await db.patient.findFirst({
            where: {
                phone: createPatientDto.phone,
                deletedAt: null,
            },
        });

        if (existing) {
            throw new ConflictException(
                `A patient with phone ${createPatientDto.phone} already exists (ID: ${existing.patientUid}).`,
            );
        }

        const patientUid = await this.generatePatientUid(db);

        return db.patient.create({
            data: {
                ...createPatientDto,
                patientUid,
                dob: createPatientDto.dob ? new Date(createPatientDto.dob) : undefined,
                allergies: createPatientDto.allergies || [],
                chronicConditions: createPatientDto.chronicConditions || [],
            },
        });
    }

    // ─── FIND ALL PATIENTS ────────────────────────────────────────────
    async findAll(tenant: any, query: PatientQueryDto) {
        const db = await this.tenantDb.getClient(tenant);
        const { search, page = 1, limit = 20, gender, bloodGroup } = query;

        const skip = (page - 1) * limit;

        const where: any = {
            deletedAt: null,
            ...(gender && { gender }),
            ...(bloodGroup && { bloodGroup }),
            ...(search && {
                OR: [
                    { name: { contains: search, mode: 'insensitive' } },
                    { phone: { contains: search } },
                    { patientUid: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } },
                ],
            }),
        };

        const [data, total] = await Promise.all([
            db.patient.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                select: {
                    id: true,
                    patientUid: true,
                    name: true,
                    phone: true,
                    email: true,
                    gender: true,
                    bloodGroup: true,
                    dob: true,
                    city: true,
                    createdAt: true,
                },
            }),
            db.patient.count({ where }),
        ]);

        return {
            data,
            pagination: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                hasNext: page < Math.ceil(total / limit),
                hasPrev: page > 1,
            },
        };
    }

    // ─── FIND ONE PATIENT ─────────────────────────────────────────────
    async findOne(tenant: any, id: string) {
        const db = await this.tenantDb.getClient(tenant);

        const patient = await db.patient.findFirst({
            where: { id, deletedAt: null },
            include: {
                appointments: {
                    orderBy: { createdAt: 'desc' },
                    take: 5,
                    select: {
                        id: true,
                        appointmentNumber: true,
                        appointmentDate: true,
                        appointmentTime: true,
                        status: true,
                    },
                },
                visits: {
                    orderBy: { visitDate: 'desc' },
                    take: 5,
                    select: {
                        id: true,
                        visitDate: true,
                        assessment: true,
                    },
                },
                _count: {
                    select: {
                        appointments: true,
                        visits: true,
                        invoices: true,
                    },
                },
            },
        });

        if (!patient) {
            throw new NotFoundException(`Patient with ID "${id}" not found.`);
        }

        return patient;
    }

    // ─── UPDATE PATIENT ───────────────────────────────────────────────
    async update(tenant: any, id: string, updatePatientDto: UpdatePatientDto) {
        const db = await this.tenantDb.getClient(tenant);
        await this.findOne(tenant, id); // Verify exists

        return db.patient.update({
            where: { id },
            data: {
                ...updatePatientDto,
                dob: updatePatientDto.dob ? new Date(updatePatientDto.dob) : undefined,
            },
        });
    }

    // ─── SOFT DELETE PATIENT ──────────────────────────────────────────
    async remove(tenant: any, id: string) {
        const db = await this.tenantDb.getClient(tenant);
        await this.findOne(tenant, id); // Verify exists

        await db.patient.update({
            where: { id },
            data: { deletedAt: new Date() },
        });

        return { message: 'Patient record deleted successfully.' };
    }

    // ─── GET PATIENT VISITS ────────────────────────────────────────────
    async getPatientVisits(tenant: any, id: string, page = 1, limit = 10) {
        const db = await this.tenantDb.getClient(tenant);
        await this.findOne(tenant, id);

        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            db.visit.findMany({
                where: { patientId: id },
                skip,
                take: limit,
                orderBy: { visitDate: 'desc' },
                include: {
                    doctor: { select: { name: true, specialization: true } },
                    prescriptions: { select: { id: true, medications: true } },
                },
            }),
            db.visit.count({ where: { patientId: id } }),
        ]);

        return { data, pagination: { page, limit, total } };
    }

    // ─── GET PATIENT INVOICES ──────────────────────────────────────────
    async getPatientInvoices(tenant: any, id: string) {
        const db = await this.tenantDb.getClient(tenant);
        await this.findOne(tenant, id);

        return db.invoice.findMany({
            where: { patientId: id },
            orderBy: { createdAt: 'desc' },
            include: {
                payments: { select: { amount: true, paymentMethod: true, paidAt: true } },
            },
        });
    }
}
