import { Controller, Post, Body, Logger, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CreateBookingUseCase } from '../../application/use-cases/create-booking.use-case';
import { CreateBookingCommand } from '../../application/dtos/create-booking.dto';
import { CreateBookingRequestDto } from '../dtos/create-booking.request.dto';

@ApiTags('bookings')
@Controller('bookings')
export class BookingsController {
  private readonly logger = new Logger(BookingsController.name);

  constructor(private readonly createBookingUseCase: CreateBookingUseCase) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new booking' })
  @ApiResponse({ status: 201, description: 'Booking created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiResponse({ status: 404, description: 'Car not found' })
  @ApiResponse({ status: 409, description: 'Booking conflict or car not available' })
  async createBooking(@Body() dto: CreateBookingRequestDto) {
    this.logger.log(`POST /bookings: Creating booking for user ${dto.userId}`);

    const command = new CreateBookingCommand(
      dto.userId,
      dto.carId,
      new Date(dto.startDate),
      new Date(dto.endDate),
      dto.licenseNumber,
      new Date(dto.licenseExpiryDate),
    );

    return await this.createBookingUseCase.execute(command);
  }
}

