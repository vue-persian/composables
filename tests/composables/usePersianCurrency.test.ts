import { describe, it, expect } from 'vitest';
import { usePersianCurrency } from '../../src/composables/usePersianCurrency';

describe('usePersianCurrency', () => {
  it('should initialize with zero', () => {
    const { currency } = usePersianCurrency();
    expect(currency.value).toContain('۰');
  });

  it('should format as toman by default', () => {
    const { currency, unitLabel } = usePersianCurrency(100000);
    expect(currency.value).toContain('تومان');
    expect(unitLabel.value).toBe('تومان');
  });

  it('should format as rial', () => {
    const { currency, unitLabel } = usePersianCurrency(100000, { unit: 'rial' });
    expect(currency.value).toContain('ریال');
    expect(unitLabel.value).toBe('ریال');
  });

  it('should convert rial to toman', () => {
    const { currency } = usePersianCurrency(100000, { unit: 'toman' });
    expect(currency.value).toContain('۱۰٬۰۰۰');
  });

  it('should use custom separator', () => {
    const { currency } = usePersianCurrency(1000000, { separator: ',' });
    expect(currency.value).toContain(',');
  });

  it('should hide unit', () => {
    const { currency } = usePersianCurrency(100000, { showUnit: false });
    expect(currency.value).not.toContain('تومان');
  });

  it('should set amount', () => {
    const { currency, setAmount } = usePersianCurrency(1000);
    setAmount(5000);
    expect(currency.value).toContain('۵۰۰');
  });

  it('should convert unit', () => {
    const { currency, convertUnit, unitLabel } = usePersianCurrency(100000, { unit: 'rial' });
    convertUnit();
    expect(unitLabel.value).toBe('تومان');
  });
});
