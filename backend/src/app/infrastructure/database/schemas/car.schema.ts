import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CarDocumentType = HydratedDocument<CarDocument>;

@Schema({ collection: 'cars' })
export class CarDocument {
  @Prop({ required: true })
  brand: string;

  @Prop({ required: true })
  model: string;

  @Prop({ required: true })
  stock: number;

  @Prop({ required: true })
  peakSeasonPrice: number;

  @Prop({ required: true })
  midSeasonPrice: number;

  @Prop({ required: true })
  offSeasonPrice: number;
}

export const CarSchema = SchemaFactory.createForClass(CarDocument);

