import { Season, SeasonType } from '../value-objects/season.value-object';
import { Price } from '../value-objects/price.value-object';

export class Car {
  constructor(
    private readonly id: string,
    private readonly brand: string,
    private readonly model: string,
    private readonly stock: number,
    private readonly peakSeasonPrice: Price,
    private readonly midSeasonPrice: Price,
    private readonly offSeasonPrice: Price,
  ) {}

  getPriceForSeason(season: Season): Price {
    const seasonType = season.getType();
    switch (seasonType) {
      case SeasonType.PEAK:
        return this.peakSeasonPrice;
      case SeasonType.MID:
        return this.midSeasonPrice;
      case SeasonType.OFF:
        return this.offSeasonPrice;
    }
  }

  isAvailable(): boolean {
    return this.stock > 0;
  }

  getId(): string {
    return this.id;
  }

  getBrand(): string {
    return this.brand;
  }

  getModel(): string {
    return this.model;
  }

  getStock(): number {
    return this.stock;
  }
}

