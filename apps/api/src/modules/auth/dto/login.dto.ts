import { IsEmail, IsString, MinLength, MaxLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
    @ApiProperty({ example: 'doctor@apollohospitals.com' })
    @IsEmail({}, { message: 'Please enter a valid email address' })
    email: string;

    @ApiProperty({ example: 'Password@123' })
    @IsString()
    @MinLength(6)
    @MaxLength(128)
    password: string;
}
