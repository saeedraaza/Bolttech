import { Booking } from '../../domain/entities/booking.entity';
import { DateRange } from '../../domain/value-objects/date-range.value-object';

export interface BookingRepositoryPort {
  save(booking: Booking): Promise<Booking>;
  findByUserAndDateRange(userId: string, dateRange: DateRange): Promise<Booking[]>;
}

