import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type BookingDocumentType = HydratedDocument<BookingDocument>;

@Schema({ collection: 'bookings' })
export class BookingDocument {
  @Prop({ required: true })
  userId: string;

  @Prop({ required: true })
  carId: string;

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ required: true })
  licenseNumber: string;

  @Prop({ required: true })
  licenseExpiryDate: Date;

  @Prop({ required: true })
  totalPrice: number;

  @Prop({ required: true })
  createdAt: Date;
}

export const BookingSchema = SchemaFactory.createForClass(BookingDocument);

