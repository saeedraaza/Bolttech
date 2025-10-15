import { DateRange } from '../value-objects/date-range.value-object';
import { DrivingLicense } from '../value-objects/driving-license.value-object';

export class Booking {
  constructor(
    private readonly id: string,
    private readonly userId: string,
    private readonly carId: string,
    private readonly dateRange: DateRange,
    private readonly drivingLicense: DrivingLicense,
    private readonly totalPrice: number,
    private readonly createdAt: Date,
  ) {
    this.validateLicense();
  }

  private validateLicense(): void {
    if (!this.drivingLicense.isValidForPeriod(this.dateRange)) {
      throw new Error(
        'Driving license must be valid through all booking period',
      );
    }
  }

  getId(): string {
    return this.id;
  }

  getUserId(): string {
    return this.userId;
  }

  getCarId(): string {
    return this.carId;
  }

  getDateRange(): DateRange {
    return this.dateRange;
  }

  getDrivingLicense(): DrivingLicense {
    return this.drivingLicense;
  }

  getTotalPrice(): number {
    return this.totalPrice;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  hasDateConflict(other: Booking): boolean {
    return (
      this.userId === other.userId &&
      this.dateRange.overlaps(other.dateRange)
    );
  }
}

