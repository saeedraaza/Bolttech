import { Car } from '../../domain/entities/car.entity';

export interface CarRepositoryPort {
  findAll(): Promise<Car[]>;
}

