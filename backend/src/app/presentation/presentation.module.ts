import { Module } from '@nestjs/common';
import { DatabaseModule } from '../infrastructure/database.module';
import { CarsController } from './controllers/cars.controller';
import { GetAvailableCarsUseCase } from '../application/use-cases/get-available-cars.use-case';
import { CarRepository } from '../infrastructure/database/repositories/car.repository';

@Module({
  imports: [DatabaseModule],
  controllers: [CarsController],
  providers: [
    GetAvailableCarsUseCase,
    {
      provide: 'CarRepositoryPort',
      useExisting: CarRepository,
    },
  ],
})
export class PresentationModule {}

