import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BookingRepositoryPort } from '../../../application/ports/booking.repository.port';
import { Booking } from '../../../domain/entities/booking.entity';
import { DateRange } from '../../../domain/value-objects/date-range.value-object';
import { DrivingLicense } from '../../../domain/value-objects/driving-license.value-object';
import { BookingDocument, BookingDocumentType } from '../schemas/booking.schema';

@Injectable()
export class BookingRepository implements BookingRepositoryPort {
  constructor(
    @InjectModel(BookingDocument.name)
    private readonly bookingModel: Model<BookingDocument>,
  ) {}

  async save(booking: Booking): Promise<Booking> {
    const bookingDoc = new this.bookingModel({
      userId: booking.getUserId(),
      carId: booking.getCarId(),
      startDate: booking.getDateRange().getStartDate(),
      endDate: booking.getDateRange().getEndDate(),
      licenseNumber: booking.getDrivingLicense().getLicenseNumber(),
      licenseExpiryDate: booking.getDrivingLicense().getExpiryDate(),
      totalPrice: booking.getTotalPrice(),
      createdAt: booking.getCreatedAt(),
    });

    const saved = await bookingDoc.save();
    return this.toDomain(saved);
  }

  async findByUserAndDateRange(userId: string, dateRange: DateRange): Promise<Booking[]> {
    const bookings = await this.bookingModel.find({
      userId,
      $or: [
        {
          startDate: { $lte: dateRange.getEndDate() },
          endDate: { $gte: dateRange.getStartDate() },
        },
      ],
    }).exec();

    return bookings.map((doc) => this.toDomain(doc));
  }

  private toDomain(doc: BookingDocumentType): Booking {
    const dateRange = DateRange.create(new Date(doc.startDate), new Date(doc.endDate));
    const license = DrivingLicense.create(doc.licenseNumber, new Date(doc.licenseExpiryDate));

    return new Booking(
      doc._id.toString(),
      doc.userId,
      doc.carId,
      dateRange,
      license,
      doc.totalPrice,
      new Date(doc.createdAt),
    );
  }
}

