import { DateRange } from './date-range.value-object';

describe('DateRange Value Object', () => {
  describe('validation', () => {
    it('should create valid date range', () => {
      const startDate = new Date('2024-06-01');
      const endDate = new Date('2024-06-10');
      const dateRange = DateRange.create(startDate, endDate);

      expect(dateRange.getStartDate()).toEqual(startDate);
      expect(dateRange.getEndDate()).toEqual(endDate);
    });

    it('should throw error when start date is after end date', () => {
      const startDate = new Date('2024-06-10');
      const endDate = new Date('2024-06-01');

      expect(() => DateRange.create(startDate, endDate)).toThrow(
        'Start date must be before or equal to end date',
      );
    });

    it('should allow same start and end date', () => {
      const date = new Date('2024-06-01');
      const dateRange = DateRange.create(date, date);

      expect(dateRange.getStartDate()).toEqual(date);
      expect(dateRange.getEndDate()).toEqual(date);
    });
  });

  describe('overlap detection', () => {
    it('should detect overlapping ranges', () => {
      const range1 = DateRange.create(new Date('2024-06-01'), new Date('2024-06-10'));
      const range2 = DateRange.create(new Date('2024-06-05'), new Date('2024-06-15'));

      expect(range1.overlaps(range2)).toBe(true);
      expect(range2.overlaps(range1)).toBe(true);
    });

    it('should detect non-overlapping ranges', () => {
      const range1 = DateRange.create(new Date('2024-06-01'), new Date('2024-06-10'));
      const range2 = DateRange.create(new Date('2024-06-11'), new Date('2024-06-20'));

      expect(range1.overlaps(range2)).toBe(false);
      expect(range2.overlaps(range1)).toBe(false);
    });

    it('should detect adjacent ranges as overlapping on boundary', () => {
      const range1 = DateRange.create(new Date('2024-06-01'), new Date('2024-06-10'));
      const range2 = DateRange.create(new Date('2024-06-10'), new Date('2024-06-20'));

      expect(range1.overlaps(range2)).toBe(true);
    });

    it('should detect when one range contains another', () => {
      const range1 = DateRange.create(new Date('2024-06-01'), new Date('2024-06-20'));
      const range2 = DateRange.create(new Date('2024-06-05'), new Date('2024-06-10'));

      expect(range1.overlaps(range2)).toBe(true);
      expect(range2.overlaps(range1)).toBe(true);
    });
  });
});

