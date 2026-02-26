import { Injectable } from '@nestjs/common';
import { TenantDatabaseService } from '../../database/tenant-database.service';

@Injectable()
export class AppointmentsService {
    constructor(private readonly tenantDb: TenantDatabaseService) { }
    // TODO: Implement in Phase 1 Month 2
}
