import { Season, SeasonType } from './season.value-object';

describe('Season Value Object', () => {
  describe('Peak Season (June 1 - September 15)', () => {
    it('should return PEAK for June 1st', () => {
      const date = new Date('2024-06-01');
      const season = Season.fromDate(date);
      expect(season.getType()).toBe(SeasonType.PEAK);
    });

    it('should return PEAK for July 15th', () => {
      const date = new Date('2024-07-15');
      const season = Season.fromDate(date);
      expect(season.getType()).toBe(SeasonType.PEAK);
    });

    it('should return PEAK for September 15th', () => {
      const date = new Date('2024-09-15');
      const season = Season.fromDate(date);
      expect(season.getType()).toBe(SeasonType.PEAK);
    });
  });

  describe('Mid Season', () => {
    it('should return MID for March 1st', () => {
      const date = new Date('2024-03-01');
      const season = Season.fromDate(date);
      expect(season.getType()).toBe(SeasonType.MID);
    });

    it('should return MID for September 16th', () => {
      const date = new Date('2024-09-16');
      const season = Season.fromDate(date);
      expect(season.getType()).toBe(SeasonType.MID);
    });

    it('should return MID for October 31st', () => {
      const date = new Date('2024-10-31');
      const season = Season.fromDate(date);
      expect(season.getType()).toBe(SeasonType.MID);
    });
  });

  describe('Off Season (November 1 - February 28/29)', () => {
    it('should return OFF for November 1st', () => {
      const date = new Date('2024-11-01');
      const season = Season.fromDate(date);
      expect(season.getType()).toBe(SeasonType.OFF);
    });

    it('should return OFF for January 15th', () => {
      const date = new Date('2024-01-15');
      const season = Season.fromDate(date);
      expect(season.getType()).toBe(SeasonType.OFF);
    });
  });

  describe('equals', () => {
    it('should return true for same season types', () => {
      const season1 = Season.fromDate(new Date('2024-06-01'));
      const season2 = Season.fromDate(new Date('2024-07-01'));
      expect(season1.equals(season2)).toBe(true);
    });

    it('should return false for different season types', () => {
      const season1 = Season.fromDate(new Date('2024-06-01'));
      const season2 = Season.fromDate(new Date('2024-11-01'));
      expect(season1.equals(season2)).toBe(false);
    });
  });
});

