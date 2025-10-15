import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { CarDocument, CarSchema } from './database/schemas/car.schema';
import { CarRepository } from './database/repositories/car.repository';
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
    ]),
  ],
  providers: [CarRepository, SeedService],
  exports: [CarRepository],
})
export class DatabaseModule {}

