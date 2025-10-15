export class GetAvailableCarsQuery {
  constructor(
    public readonly startDate: Date,
    public readonly endDate: Date,
  ) {}
}

export class CarAvailabilityDto {
  constructor(
    public readonly id: string,
    public readonly brand: string,
    public readonly model: string,
    public readonly stock: number,
    public readonly totalPrice: number,
    public readonly averageDayPrice: number,
  ) {}
}

