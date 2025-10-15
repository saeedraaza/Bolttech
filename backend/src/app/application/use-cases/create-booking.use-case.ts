import { Injectable, Logger, Inject, ConflictException, NotFoundException } from '@nestjs/common';
import { BookingRepositoryPort } from '../ports/booking.repository.port';
import { CarRepositoryPort } from '../ports/car.repository.port';
import { CreateBookingCommand, BookingCreatedDto } from '../dtos/create-booking.dto';
import { Booking } from '../../domain/entities/booking.entity';
import { DateRange } from '../../domain/value-objects/date-range.value-object';
import { DrivingLicense } from '../../domain/value-objects/driving-license.value-object';
import { Season } from '../../domain/value-objects/season.value-object';
import { Car } from '../../domain/entities/car.entity';

@Injectable()
export class CreateBookingUseCase {
  private readonly logger = new Logger(CreateBookingUseCase.name);

  constructor(
    @Inject('BookingRepositoryPort')
    private readonly bookingRepository: BookingRepositoryPort,
    @Inject('CarRepositoryPort')
    private readonly carRepository: CarRepositoryPort,
  ) {}

  async execute(command: CreateBookingCommand): Promise<BookingCreatedDto> {
    this.logger.log(`Creating booking for user ${command.userId} and car ${command.carId}`);

    // Validate car exists
    const cars = await this.carRepository.findAll();
    const car = cars.find((c) => c.getId() === command.carId);
    if (!car) {
      throw new NotFoundException(`Car with id ${command.carId} not found`);
    }

    if (!car.isAvailable()) {
      throw new ConflictException(`Car ${command.carId} is not available`);
    }

    // Create value objects
    const dateRange = DateRange.create(command.startDate, command.endDate);
    const drivingLicense = DrivingLicense.create(
      command.licenseNumber,
      command.licenseExpiryDate,
    );

    // Check for user booking conflicts
    const existingBookings = await this.bookingRepository.findByUserAndDateRange(
      command.userId,
      dateRange,
    );

    if (existingBookings.length > 0) {
      throw new ConflictException(
        'User already has a booking on the same dates',
      );
    }

        // Calculate total price
        const totalPrice = parseFloat(
          this.calculateTotalPrice(car, dateRange).toFixed(2),
        );

        // Create booking (constructor validates license)
        const booking = new Booking(
          this.generateId(),
          command.userId,
          command.carId,
          dateRange,
          drivingLicense,
          totalPrice,
          new Date(),
        );

    // Save booking
    const savedBooking = await this.bookingRepository.save(booking);

    return new BookingCreatedDto(
      savedBooking.getId(),
      savedBooking.getUserId(),
      savedBooking.getCarId(),
      savedBooking.getDateRange().getStartDate(),
      savedBooking.getDateRange().getEndDate(),
      savedBooking.getTotalPrice(),
      savedBooking.getCreatedAt(),
    );
  }

  private calculateTotalPrice(car: Car, dateRange: DateRange): number {
    let totalPrice = 0;
    let currentDate = new Date(dateRange.getStartDate());
    const endDate = dateRange.getEndDate();

    while (currentDate <= endDate) {
      const season = Season.fromDate(currentDate);
      const dayPrice = car.getPriceForSeason(season).getAmount();
      totalPrice += dayPrice;
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return totalPrice;
  }

  private generateId(): string {
    return `booking-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
  }
}
