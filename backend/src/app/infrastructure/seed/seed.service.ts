import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CarDocument } from '../database/schemas/car.schema';

@Injectable()
export class SeedService implements OnModuleInit {
  private readonly logger = new Logger(SeedService.name);

  constructor(
    @InjectModel(CarDocument.name)
    private readonly carModel: Model<CarDocument>,
  ) {}

  async onModuleInit() {
    await this.seedCars();
  }

  private async seedCars() {
    const count = await this.carModel.countDocuments();
    if (count > 0) {
      this.logger.log('Database already seeded');
      return;
    }

    const cars = [
      { brand: 'Toyota', model: 'Yaris', stock: 3, peakSeasonPrice: 98.43, midSeasonPrice: 76.89, offSeasonPrice: 53.65 },
      { brand: 'Seat', model: 'Ibiza', stock: 5, peakSeasonPrice: 85.12, midSeasonPrice: 65.73, offSeasonPrice: 46.85 },
      { brand: 'Nissan', model: 'Qashqai', stock: 2, peakSeasonPrice: 101.46, midSeasonPrice: 82.94, offSeasonPrice: 59.87 },
      { brand: 'Jaguar', model: 'e-pace', stock: 1, peakSeasonPrice: 120.54, midSeasonPrice: 91.35, offSeasonPrice: 70.27 },
      { brand: 'Mercedes', model: 'Vito', stock: 2, peakSeasonPrice: 109.16, midSeasonPrice: 89.64, offSeasonPrice: 64.97 },
    ];

    await this.carModel.insertMany(cars);
    this.logger.log(`✓ Seeded ${cars.length} cars`);
  }
}

