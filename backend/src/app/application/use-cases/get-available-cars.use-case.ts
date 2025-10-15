import { Injectable, Logger, Inject } from '@nestjs/common';
import { CarRepositoryPort } from '../ports/car.repository.port';
import { GetAvailableCarsQuery, CarAvailabilityDto } from '../dtos/get-available-cars.dto';
import { Season } from '../../domain/value-objects/season.value-object';
import { Car } from '../../domain/entities/car.entity';

@Injectable()
export class GetAvailableCarsUseCase {
  private readonly logger = new Logger(GetAvailableCarsUseCase.name);

  constructor(
    @Inject('CarRepositoryPort')
    private readonly carRepository: CarRepositoryPort,
  ) {}

  async execute(query: GetAvailableCarsQuery): Promise<CarAvailabilityDto[]> {
    this.logger.log(
      `Fetching available cars from ${query.startDate.toISOString()} to ${query.endDate.toISOString()}`,
    );

    const cars = await this.carRepository.findAll();
    const availableCars = cars.filter((car) => car.isAvailable());

    return availableCars.map((car) => {
      const totalPrice = this.calculateTotalPrice(
        car,
        query.startDate,
        query.endDate,
      );
      const days = this.calculateDays(query.startDate, query.endDate);
      const averageDayPrice = totalPrice / days;

      return new CarAvailabilityDto(
        car.getId(),
        car.getBrand(),
        car.getModel(),
        car.getStock(),
        parseFloat(totalPrice.toFixed(2)),
        parseFloat(averageDayPrice.toFixed(2)),
      );
    });
  }

  private calculateTotalPrice(car: Car, startDate: Date, endDate: Date): number {
    let totalPrice = 0;
    let currentDate = new Date(startDate);

    while (currentDate <= endDate) {
      const season = Season.fromDate(currentDate);
      const dayPrice = car.getPriceForSeason(season).getAmount();
      totalPrice += dayPrice;
      currentDate.setDate(currentDate.getDate() + 1);
    }

    return totalPrice;
  }

  private calculateDays(startDate: Date, endDate: Date): number {
    const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both days
  }
}

