import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty, IsString } from 'class-validator';

export class CreateBookingRequestDto {
  @ApiProperty({
    description: 'User ID',
    example: 'user-123',
  })
  @IsNotEmpty()
  @IsString()
  userId: string;

  @ApiProperty({
    description: 'Car ID',
    example: '68ef474d61a8566eae2e3ab4',
  })
  @IsNotEmpty()
  @IsString()
  carId: string;

  @ApiProperty({
    description: 'Booking start date (ISO 8601)',
    example: '2024-06-01',
  })
  @IsNotEmpty()
  @IsDateString()
  startDate: string;

  @ApiProperty({
    description: 'Booking end date (ISO 8601)',
    example: '2024-06-10',
  })
  @IsNotEmpty()
  @IsDateString()
  endDate: string;

  @ApiProperty({
    description: 'Driving license number',
    example: 'DL123456789',
  })
  @IsNotEmpty()
  @IsString()
  licenseNumber: string;

  @ApiProperty({
    description: 'License expiry date (ISO 8601)',
    example: '2026-12-31',
  })
  @IsNotEmpty()
  @IsDateString()
  licenseExpiryDate: string;
}

