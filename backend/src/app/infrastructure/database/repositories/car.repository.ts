import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CarRepositoryPort } from '../../../application/ports/car.repository.port';
import { Car } from '../../../domain/entities/car.entity';
import { Price } from '../../../domain/value-objects/price.value-object';
import { CarDocument, CarDocumentType } from '../schemas/car.schema';

@Injectable()
export class CarRepository implements CarRepositoryPort {
  constructor(
    @InjectModel(CarDocument.name)
    private readonly carModel: Model<CarDocument>,
  ) {}

  async findAll(): Promise<Car[]> {
    const carDocuments = await this.carModel.find().exec();
    return carDocuments.map((doc) => this.toDomain(doc));
  }

  private toDomain(doc: CarDocumentType): Car {
    return new Car(
      doc._id.toString(),
      doc.brand,
      doc.model,
      doc.stock,
      Price.fromAmount(doc.peakSeasonPrice),
      Price.fromAmount(doc.midSeasonPrice),
      Price.fromAmount(doc.offSeasonPrice),
    );
  }
}

