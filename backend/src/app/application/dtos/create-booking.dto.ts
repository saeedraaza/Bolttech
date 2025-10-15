export class CreateBookingCommand {
  constructor(
    public readonly userId: string,
    public readonly carId: string,
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly licenseNumber: string,
    public readonly licenseExpiryDate: Date,
  ) {}
}

export class BookingCreatedDto {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly carId: string,
    public readonly startDate: Date,
    public readonly endDate: Date,
    public readonly totalPrice: number,
    public readonly createdAt: Date,
  ) {}
}

