import { describe, it, expect } from 'vitest';
import { usePersianDigits } from '../../src/composables/usePersianDigits';

describe('usePersianDigits', () => {
  it('should initialize with empty value', () => {
    const { persian, western } = usePersianDigits();
    expect(persian.value).toBe('');
    expect(western.value).toBe('');
  });

  it('should convert western number to persian', () => {
    const { persian } = usePersianDigits('123');
    expect(persian.value).toBe('۱۲۳');
  });

  it('should convert western number to persian with number input', () => {
    const { persian } = usePersianDigits(456);
    expect(persian.value).toBe('۴۵۶');
  });

  it('should convert persian to western', () => {
    const { persian, western } = usePersianDigits('۱۲۳');
    expect(western.value).toBe('123');
  });

  it('should set persian value', () => {
    const { persian, setPersian } = usePersianDigits();
    setPersian('789');
    expect(persian.value).toBe('۷۸۹');
  });

  it('should detect persian digits', () => {
    const { hasPersianDigits: hasPersian, setPersian, persian } = usePersianDigits('۱۲۳');
    expect(hasPersian.value).toBe(true);
    setPersian('123');
    expect(persian.value).toBe('۱۲۳');
  });

  it('should convert to western via method', () => {
    const { persian, toWestern } = usePersianDigits('۴۵۶');
    expect(toWestern()).toBe('456');
  });
});
