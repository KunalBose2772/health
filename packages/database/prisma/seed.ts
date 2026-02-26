import { PrismaClient as GlobalClient } from '@prisma/global-client';
import { PrismaClient as TenantClient } from '@prisma/tenant-client';
import crypto from 'crypto';

// In a real app we would use bcrypt, but for seed we can use a hardcoded hash or simple crypto hash
// Providing an actual argon2id hash of 'password123' so backend auth works
const mockPasswordHash = '$argon2id$v=19$m=65536,t=3,p=4$yOj9C4KkoyF1VjRLdIJpeQ$H7X/xNHM1R7utGNfZJCff1sr4jiC3RiCqqOxKGgJ5sI';

const globalDb = new GlobalClient();
const tenantDb = new TenantClient();

async function main() {
    console.log('Seeding Global DB...');

    // Create Plan
    const proPlan = await globalDb.plan.upsert({
        where: { name: 'Pro' },
        update: {},
        create: {
            name: 'Pro',
            priceMonthly: 99.0,
            priceYearly: 990.0,
            maxUsers: 50,
            maxPatients: 10000,
            maxBranches: 2,
        }
    });

    // Create Tenant
    const tenant = await globalDb.tenant.upsert({
        where: { slug: 'demo-hospital' },
        update: {},
        create: {
            name: 'Demo Hospital',
            slug: 'demo-hospital',
            domain: 'demo.globalwebify.com',
            dbName: 'tenant_demo',
            dbHost: 'localhost',
            dbPort: 5432,
            planId: proPlan.id,
            status: 'ACTIVE'
        }
    });

    // Create Super Admin
    await globalDb.superAdminUser.upsert({
        where: { email: 'superadmin@globalwebify.com' },
        update: {},
        create: {
            name: 'Super Admin',
            email: 'superadmin@globalwebify.com',
            passwordHash: mockPasswordHash,
            role: 'SUPERADMIN'
        }
    });

    console.log('Seeding Tenant DB...');

    // Roles
    const adminRole = await tenantDb.role.upsert({
        where: { name: 'admin' },
        update: {},
        create: { name: 'admin', isSystemRole: true, permissions: ['ALL'] }
    });

    const doctorRole = await tenantDb.role.upsert({
        where: { name: 'doctor' },
        update: {},
        create: { name: 'doctor', isSystemRole: true, permissions: ['VIEW_PATIENTS', 'CREATE_PRESCRIPTIONS'] }
    });

    const nurseRole = await tenantDb.role.upsert({
        where: { name: 'nurse' },
        update: {},
        create: { name: 'nurse', isSystemRole: true, permissions: ['VIEW_PATIENTS', 'MANAGE_VITALS'] }
    });

    // Department
    const cardiology = await tenantDb.department.upsert({
        where: { code: 'CARDIO' },
        update: {},
        create: { name: 'Cardiology', code: 'CARDIO' }
    });

    // Users
    await tenantDb.user.upsert({
        where: { email: 'admin@demohospital.com' },
        update: {},
        create: {
            employeeId: 'EMP-001',
            name: 'Tenant Admin',
            email: 'admin@demohospital.com',
            passwordHash: mockPasswordHash,
            roleId: adminRole.id
        }
    });

    await tenantDb.user.upsert({
        where: { email: 'doctor@demohospital.com' },
        update: {},
        create: {
            employeeId: 'DOC-001',
            name: 'Dr. John Doe',
            email: 'doctor@demohospital.com',
            passwordHash: mockPasswordHash,
            roleId: doctorRole.id,
            departmentId: cardiology.id,
            isDoctor: true,
            specialization: 'Cardiologist',
            consultationFee: 500
        }
    });

    await tenantDb.user.upsert({
        where: { email: 'nurse@demohospital.com' },
        update: {},
        create: {
            employeeId: 'NRS-001',
            name: 'Nurse Jane Smith',
            email: 'nurse@demohospital.com',
            passwordHash: mockPasswordHash,
            roleId: nurseRole.id,
            departmentId: cardiology.id
        }
    });

    // Patient
    await tenantDb.patient.upsert({
        where: { patientUid: 'GW-2026-000001' },
        update: {},
        create: {
            patientUid: 'GW-2026-000001',
            name: 'Alice Cooper',
            dob: new Date('1990-05-15'),
            gender: 'FEMALE',
            bloodGroup: 'O_POS',
            phone: '+1234567890',
            email: 'alice@example.com'
        }
    });

    console.log('Seed complete! Use password "password123" (if matched with your backend auth logic) for logging in.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await globalDb.$disconnect();
        await tenantDb.$disconnect();
    });
