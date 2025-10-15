import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { CarDocument, CarSchema } from './database/schemas/car.schema';
import { BookingDocument, BookingSchema } from './database/schemas/booking.schema';
import { CarRepository } from './database/repositories/car.repository';
import { BookingRepository } from './database/repositories/booking.repository';
import { SeedService } from './seed/seed.service';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get('MONGODB_URI') || 'mongodb://localhost:27017/carental',
      }),
    }),
    MongooseModule.forFeature([
      { name: CarDocument.name, schema: CarSchema },
      { name: BookingDocument.name, schema: BookingSchema },
    ]),
  ],
  providers: [CarRepository, BookingRepository, SeedService],
  exports: [CarRepository, BookingRepository],
})
export class DatabaseModule {}

