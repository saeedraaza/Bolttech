import { DrivingLicense } from './driving-license.value-object';
import { DateRange } from './date-range.value-object';

describe('DrivingLicense Value Object', () => {
  describe('validation', () => {
    it('should create valid driving license', () => {
      const license = DrivingLicense.create('DL123456', new Date('2026-12-31'));

      expect(license.getLicenseNumber()).toBe('DL123456');
      expect(license.getExpiryDate()).toEqual(new Date('2026-12-31'));
    });

    it('should throw error for empty license number', () => {
      expect(() => DrivingLicense.create('', new Date('2026-12-31'))).toThrow(
        'License number cannot be empty',
      );
    });

    it('should throw error for whitespace-only license number', () => {
      expect(() => DrivingLicense.create('   ', new Date('2026-12-31'))).toThrow(
        'License number cannot be empty',
      );
    });
  });

  describe('period validation', () => {
    it('should be valid for entire booking period', () => {
      const license = DrivingLicense.create('DL123456', new Date('2026-12-31'));
      const dateRange = DateRange.create(new Date('2024-06-01'), new Date('2024-06-10'));

      expect(license.isValidForPeriod(dateRange)).toBe(true);
    });

    it('should be invalid if expires before end date', () => {
      const license = DrivingLicense.create('DL123456', new Date('2024-06-05'));
      const dateRange = DateRange.create(new Date('2024-06-01'), new Date('2024-06-10'));

      expect(license.isValidForPeriod(dateRange)).toBe(false);
    });

    it('should be valid if expires on end date', () => {
      const license = DrivingLicense.create('DL123456', new Date('2024-06-10'));
      const dateRange = DateRange.create(new Date('2024-06-01'), new Date('2024-06-10'));

      expect(license.isValidForPeriod(dateRange)).toBe(true);
    });
  });
});

