import {
    IsString, IsEmail, IsOptional, IsEnum, IsArray, IsBoolean,
    IsDateString, MinLength, MaxLength, Matches, IsNotEmpty
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export enum Gender {
    MALE = 'MALE',
    FEMALE = 'FEMALE',
    OTHER = 'OTHER',
    PREFER_NOT_TO_SAY = 'PREFER_NOT_TO_SAY',
}

export enum BloodGroup {
    A_POS = 'A_POS',
    A_NEG = 'A_NEG',
    B_POS = 'B_POS',
    B_NEG = 'B_NEG',
    AB_POS = 'AB_POS',
    AB_NEG = 'AB_NEG',
    O_POS = 'O_POS',
    O_NEG = 'O_NEG',
    UNKNOWN = 'UNKNOWN',
}

export class CreatePatientDto {
    @ApiProperty({ example: 'Rajesh Kumar' })
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    @MaxLength(255)
    name: string;

    @ApiPropertyOptional({ example: '1985-06-15' })
    @IsOptional()
    @IsDateString()
    dob?: string;

    @ApiPropertyOptional({ enum: Gender })
    @IsOptional()
    @IsEnum(Gender)
    gender?: Gender;

    @ApiPropertyOptional({ enum: BloodGroup })
    @IsOptional()
    @IsEnum(BloodGroup)
    bloodGroup?: BloodGroup;

    @ApiProperty({ example: '9876543210' })
    @IsString()
    @IsNotEmpty()
    @Matches(/^[6-9]\d{9}$/, { message: 'Please enter a valid 10-digit Indian mobile number' })
    phone: string;

    @ApiPropertyOptional({ example: 'rajesh@example.com' })
    @IsOptional()
    @IsEmail()
    email?: string;

    @ApiPropertyOptional({ example: '123, MG Road, Bengaluru' })
    @IsOptional()
    @IsString()
    address?: string;

    @ApiPropertyOptional({ example: 'Bengaluru' })
    @IsOptional()
    @IsString()
    city?: string;

    @ApiPropertyOptional({ example: 'Karnataka' })
    @IsOptional()
    @IsString()
    state?: string;

    @ApiPropertyOptional({ example: '560001' })
    @IsOptional()
    @IsString()
    @Matches(/^\d{6}$/, { message: 'Pincode must be 6 digits' })
    pincode?: string;

    @ApiPropertyOptional({ example: 'Priya Kumar' })
    @IsOptional()
    @IsString()
    emergencyContactName?: string;

    @ApiPropertyOptional({ example: '9876500000' })
    @IsOptional()
    @IsString()
    emergencyContactPhone?: string;

    @ApiPropertyOptional({ example: ['Penicillin', 'Sulfa drugs'], type: [String] })
    @IsOptional()
    @IsArray()
    allergies?: string[];

    @ApiPropertyOptional({ example: ['Diabetes Type 2', 'Hypertension'], type: [String] })
    @IsOptional()
    @IsArray()
    chronicConditions?: string[];

    @ApiPropertyOptional({ example: 'Star Health Insurance' })
    @IsOptional()
    @IsString()
    insuranceProvider?: string;

    @ApiPropertyOptional({ example: 'STAR-2026-123456' })
    @IsOptional()
    @IsString()
    insuranceNumber?: string;
}
