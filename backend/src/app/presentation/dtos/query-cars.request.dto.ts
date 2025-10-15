import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsNotEmpty } from 'class-validator';

export class QueryCarsRequestDto {
  @ApiProperty({
    description: 'Start date of the rental period (ISO 8601)',
    example: '2024-06-01',
  })
  @IsNotEmpty()
  @IsDateString()
  startDate: string;

  @ApiProperty({
    description: 'End date of the rental period (ISO 8601)',
    example: '2024-06-10',
  })
  @IsNotEmpty()
  @IsDateString()
  endDate: string;
}

