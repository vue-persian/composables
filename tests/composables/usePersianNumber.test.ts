import { describe, it, expect } from 'vitest';
import { usePersianNumber } from '../../src/composables/usePersianNumber';

describe('usePersianNumber', () => {
  it('should initialize with zero', () => {
    const { formatted } = usePersianNumber();
    expect(formatted.value).toBe('۰');
  });

  it('should initialize with custom value', () => {
    const { formatted } = usePersianNumber(1234);
    expect(formatted.value).toBe('۱٬۲۳۴');
  });

  it('should format with default thousand separator', () => {
    const { formatted } = usePersianNumber(1000000);
    expect(formatted.value).toBe('۱٬۰۰۰٬۰۰۰');
  });

  it('should format with custom separator', () => {
    const { formatted } = usePersianNumber(1000000, { thousandSeparator: ',' });
    expect(formatted.value).toBe('۱,۰۰۰,۰۰۰');
  });

  it('should format with prefix', () => {
    const { formatted } = usePersianNumber(100, { prefix: '$' });
    expect(formatted.value).toBe('$۱۰۰');
  });

  it('should format with suffix', () => {
    const { formatted } = usePersianNumber(100, { suffix: 'USD' });
    expect(formatted.value).toBe('۱۰۰USD');
  });

  it('should format with decimals', () => {
    const { formatted } = usePersianNumber(100.5, { decimals: 2 });
    expect(formatted.value).toContain('٫');
  });

  it('should set number', () => {
    const { formatted, setNumber } = usePersianNumber(100);
    setNumber(500);
    expect(formatted.value).toBe('۵۰۰');
  });

  it('should handle string input', () => {
    const { formatted } = usePersianNumber('12345');
    expect(formatted.value).toBe('۱۲٬۳۴۵');
  });
});
