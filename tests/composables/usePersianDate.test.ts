import { describe, it, expect, beforeEach } from 'vitest';
import { usePersianDate } from '../../src/composables/usePersianDate';

describe('usePersianDate', () => {
  it('should initialize with current date', () => {
    const { persianDate, jalali } = usePersianDate();
    expect(jalali.value).toBeDefined();
    expect(persianDate.value).toBeTruthy();
  });

  it('should initialize with custom date', () => {
    const date = new Date(2024, 2, 20);
    const { jalali } = usePersianDate(date);
    expect(jalali.value.jy).toBeGreaterThan(1400);
  });

  it('should format as full date', () => {
    const { persianDate } = usePersianDate(new Date(2024, 2, 20), { format: 'full' });
    expect(persianDate.value).toBeTruthy();
  });

  it('should format as short date', () => {
    const { persianDate } = usePersianDate(new Date(2024, 2, 20), { format: 'short' });
    expect(persianDate.value).toBeTruthy();
  });

  it('should format as time', () => {
    const date = new Date(2024, 0, 1, 14, 30);
    const { persianDate } = usePersianDate(date, { format: 'time' });
    expect(persianDate.value).toBeTruthy();
  });

  it('should format as datetime', () => {
    const date = new Date(2024, 0, 1, 14, 30);
    const { persianDate } = usePersianDate(date, { format: 'datetime' });
    expect(persianDate.value).toBeTruthy();
  });

  it('should set to today', () => {
    const { setToday, jalali } = usePersianDate(new Date(2020, 0, 1));
    setToday();
    const today = new Date();
    const jy = jalali.value.jy;
    expect(jy).toBeGreaterThanOrEqual(1402);
  });

  it('should set jalali date', () => {
    const { jalali, setJalaliDate } = usePersianDate();
    setJalaliDate(1402, 12, 29);
    expect(jalali.value.jy).toBe(1402);
    expect(jalali.value.jm).toBe(12);
    expect(jalali.value.jd).toBe(29);
  });

  it('should convert to gregorian', () => {
    const { toGregorian, setJalaliDate } = usePersianDate();
    setJalaliDate(1402, 1, 1);
    const gregorian = toGregorian();
    expect(gregorian.gy).toBe(2023);
  });
});
