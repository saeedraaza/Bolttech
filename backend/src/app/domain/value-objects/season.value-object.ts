export enum SeasonType {
  PEAK = 'peak',
  MID = 'mid',
  OFF = 'off',
}

export class Season {
  private constructor(private readonly type: SeasonType) {}

  static fromDate(date: Date): Season {
    const month = date.getMonth() + 1; // 0-indexed
    const day = date.getDate();

    // Peak: June 1 - September 15
    if (
      (month === 6 && day >= 1) ||
      (month > 6 && month < 9) ||
      (month === 9 && day <= 15)
    ) {
      return new Season(SeasonType.PEAK);
    }

    // Mid: March 1 - May 31, September 16 - October 31
    if (
      (month >= 3 && month <= 5) ||
      (month === 9 && day >= 16) ||
      (month === 10)
    ) {
      return new Season(SeasonType.MID);
    }

    // Off-season: November 1 - February 28/29
    return new Season(SeasonType.OFF);
  }

  getType(): SeasonType {
    return this.type;
  }

  equals(other: Season): boolean {
    return this.type === other.type;
  }
}

