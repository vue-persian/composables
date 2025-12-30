import { describe, it, expect } from 'vitest';
import {
  toPersianDigits,
  toWesternDigits,
  hasPersianDigits,
  formatNumber,
  PERSIAN_DIGITS,
  WESTERN_DIGITS
} from '../../src/utils/digits';

describe('digits utility', () => {
  describe('PERSIAN_DIGITS constant', () => {
    it('should have 10 persian digits', () => {
      expect(PERSIAN_DIGITS).toHaveLength(10);
      expect(PERSIAN_DIGITS[0]).toBe('۰');
      expect(PERSIAN_DIGITS[9]).toBe('۹');
    });
  });

  describe('WESTERN_DIGITS constant', () => {
    it('should have 10 western digits', () => {
      expect(WESTERN_DIGITS).toHaveLength(10);
      expect(WESTERN_DIGITS[0]).toBe('0');
      expect(WESTERN_DIGITS[9]).toBe('9');
    });
  });

  describe('toPersianDigits', () => {
    it('should convert western digits to persian', () => {
      expect(toPersianDigits('123')).toBe('۱۲۳');
      expect(toPersianDigits('456789')).toBe('۴۵۶۷۸۹');
    });

    it('should handle numbers', () => {
      expect(toPersianDigits(123)).toBe('۱۲۳');
      expect(toPersianDigits(456.78)).toBe('۴۵۶.۷۸');
    });

    it('should handle arrays', () => {
      expect(toPersianDigits([1, 2, 3])).toBe('۱,۲,۳');
      expect(toPersianDigits(['1', '2', '3'])).toBe('۱,۲,۳');
    });

    it('should preserve non-digit characters', () => {
      expect(toPersianDigits('abc123')).toBe('abc۱۲۳');
      expect(toPersianDigits('123-456')).toBe('۱۲۳-۴۵۶');
    });

    it('should handle empty string', () => {
      expect(toPersianDigits('')).toBe('');
    });
  });

  describe('toWesternDigits', () => {
    it('should convert persian digits to western', () => {
      expect(toWesternDigits('۱۲۳')).toBe('123');
      expect(toWesternDigits('۴۵۶۷۸۹')).toBe('456789');
    });

    it('should preserve non-digit characters', () => {
      expect(toWesternDigits('abc۱۲۳')).toBe('abc123');
      expect(toWesternDigits('۱۲۳-۴۵۶')).toBe('123-456');
    });

    it('should handle empty string', () => {
      expect(toWesternDigits('')).toBe('');
    });
  });

  describe('hasPersianDigits', () => {
    it('should detect persian digits', () => {
      expect(hasPersianDigits('۱۲۳')).toBe(true);
      expect(hasPersianDigits('abc۱۲۳')).toBe(true);
    });

    it('should return false for western digits only', () => {
      expect(hasPersianDigits('123')).toBe(false);
      expect(hasPersianDigits('abc123')).toBe(false);
    });

    it('should return false for empty string', () => {
      expect(hasPersianDigits('')).toBe(false);
    });
  });

  describe('formatNumber', () => {
    it('should format with default thousand separator', () => {
      expect(formatNumber(1000000)).toBe('۱٬۰۰۰٬۰۰۰');
    });

    it('should format with custom separator', () => {
      expect(formatNumber(1000000, { thousandSeparator: ',' })).toBe('۱,۰۰۰,۰۰۰');
    });

    it('should format with prefix', () => {
      expect(formatNumber(100, { prefix: '$' })).toBe('$۱۰۰');
    });

    it('should format with suffix', () => {
      expect(formatNumber(100, { suffix: 'USD' })).toBe('۱۰۰USD');
    });

    it('should format with decimals', () => {
      expect(formatNumber(100.5, { decimals: 2 })).toContain('٫');
    });

    it('should handle zero', () => {
      expect(formatNumber(0)).toBe('۰');
    });

    it('should handle negative numbers', () => {
      expect(formatNumber(-100)).toBe('-۱۰۰');
    });
  });
});
