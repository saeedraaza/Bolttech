export class DateRange {
  private constructor(
    private readonly startDate: Date,
    private readonly endDate: Date,
  ) {
    if (startDate > endDate) {
      throw new Error('Start date must be before or equal to end date');
    }
  }

  static create(startDate: Date, endDate: Date): DateRange {
    return new DateRange(startDate, endDate);
  }

  getStartDate(): Date {
    return this.startDate;
  }

  getEndDate(): Date {
    return this.endDate;
  }

  overlaps(other: DateRange): boolean {
    return (
      this.startDate <= other.endDate && this.endDate >= other.startDate
    );
  }
}

