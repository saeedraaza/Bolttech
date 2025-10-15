import { DateRange } from './date-range.value-object';

export class DrivingLicense {
  private constructor(
    private readonly licenseNumber: string,
    private readonly expiryDate: Date,
  ) {}

  static create(licenseNumber: string, expiryDate: Date): DrivingLicense {
    if (!licenseNumber || licenseNumber.trim().length === 0) {
      throw new Error('License number cannot be empty');
    }
    return new DrivingLicense(licenseNumber, expiryDate);
  }

  isValidForPeriod(dateRange: DateRange): boolean {
    return this.expiryDate >= dateRange.getEndDate();
  }

  getLicenseNumber(): string {
    return this.licenseNumber;
  }

  getExpiryDate(): Date {
    return this.expiryDate;
  }
}

