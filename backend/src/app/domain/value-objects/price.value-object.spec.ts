import { Price } from './price.value-object';

describe('Price Value Object', () => {
  it('should create a price with valid amount', () => {
    const price = Price.fromAmount(100);
    expect(price.getAmount()).toBe(100);
  });

  it('should throw error for negative price', () => {
    expect(() => Price.fromAmount(-10)).toThrow('Price cannot be negative');
  });

  it('should multiply price by factor', () => {
    const price = Price.fromAmount(100);
    const multiplied = price.multiply(2);
    expect(multiplied.getAmount()).toBe(200);
  });

  it('should allow zero price', () => {
    const price = Price.fromAmount(0);
    expect(price.getAmount()).toBe(0);
  });

  it('should multiply with decimal factor', () => {
    const price = Price.fromAmount(100);
    const multiplied = price.multiply(1.5);
    expect(multiplied.getAmount()).toBe(150);
  });
});

