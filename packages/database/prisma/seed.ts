import { PrismaClient as GlobalClient } from '../generated/global-client/index.js';
import { PrismaClient as TenantClient } from '../generated/tenant-client/index.js';

// Argon2id hash of 'password123' (generated with: argon2.hash('password123', { type: argon2.argon2id, memoryCost: 65536, timeCost: 3, parallelism: 4 }))
const mockPasswordHash = '$argon2id$v=19$m=65536,t=3,p=4$yOj9C4KkoyF1VjRLdIJpeQ$H7X/xNHM1R7utGNfZJCff1sr4jiC3RiCqqOxKGgJ5sI';

const globalDb = new GlobalClient({
    datasources: { db: { url: process.env.DATABASE_URL || 'mysql://root:@localhost:3306/globalwebify_core' } }
});
const tenantDb = new TenantClient({
    datasources: { db: { url: process.env.TENANT_DATABASE_URL || 'mysql://root:@localhost:3306/tenant_demo' } }
});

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

    // Create Tenant - use MySQL port 3306
    await globalDb.tenant.upsert({
        where: { slug: 'demo-hospital' },
        update: {},
        create: {
            name: 'Demo Hospital',
            slug: 'demo-hospital',
            domain: 'demo.globalwebify.com',
            dbName: 'tenant_demo',
            dbHost: 'localhost',
            dbPort: 3306,
            planId: proPlan.id,
            status: 'ACTIVE'
        }
    });

    // Create Super Admin
    await globalDb.superAdminUser.upsert({
        where: { email: 'superadmin@globalwebify.com' },
        update: { passwordHash: mockPasswordHash },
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

    // Admin User
    await tenantDb.user.upsert({
        where: { email: 'admin@demohospital.com' },
        update: { passwordHash: mockPasswordHash },
        create: {
            employeeId: 'EMP-001',
            name: 'Tenant Admin',
            email: 'admin@demohospital.com',
            passwordHash: mockPasswordHash,
            roleId: adminRole.id
        }
    });

    // Doctor User
    await tenantDb.user.upsert({
        where: { email: 'doctor@demohospital.com' },
        update: { passwordHash: mockPasswordHash },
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

    // Nurse User
    await tenantDb.user.upsert({
        where: { email: 'nurse@demohospital.com' },
        update: { passwordHash: mockPasswordHash },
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

    console.log('\n✅ Seed complete!');
    console.log('\nDemo Credentials (password: password123)');
    console.log('==========================================');
    console.log('🔐 Super Admin:  superadmin@globalwebify.com  /  password123');
    console.log('🏥 Hospital Code: demo-hospital');
    console.log('👤 Admin:         admin@demohospital.com      /  password123');
    console.log('👨‍⚕️ Doctor:        doctor@demohospital.com     /  password123');
    console.log('👩‍⚕️ Nurse:         nurse@demohospital.com     /  password123');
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
