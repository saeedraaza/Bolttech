import { Module } from '@nestjs/common';
import { DatabaseModule } from '../infrastructure/database.module';
import { CarsController } from './controllers/cars.controller';
import { BookingsController } from './controllers/bookings.controller';
import { HealthController } from './controllers/health.controller';
import { GetAvailableCarsUseCase } from '../application/use-cases/get-available-cars.use-case';
import { CreateBookingUseCase } from '../application/use-cases/create-booking.use-case';
import { CarRepository } from '../infrastructure/database/repositories/car.repository';
import { BookingRepository } from '../infrastructure/database/repositories/booking.repository';

@Module({
  imports: [DatabaseModule],
  controllers: [CarsController, BookingsController, HealthController],
  providers: [
    GetAvailableCarsUseCase,
    CreateBookingUseCase,
    {
      provide: 'CarRepositoryPort',
      useExisting: CarRepository,
    },
    {
      provide: 'BookingRepositoryPort',
      useExisting: BookingRepository,
    },
  ],
})
export class PresentationModule {}

