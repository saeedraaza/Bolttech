export class Price {
  private constructor(private readonly amount: number) {
    if (amount < 0) {
      throw new Error('Price cannot be negative');
    }
  }

  static fromAmount(amount: number): Price {
    return new Price(amount);
  }

  getAmount(): number {
    return this.amount;
  }

  multiply(factor: number): Price {
    return new Price(this.amount * factor);
  }
}

