import { describe, it, expect } from 'vitest';
import { usePersianText } from '../../src/composables/usePersianText';

describe('usePersianText', () => {
  it('should initialize with empty text', () => {
    const { normalized, yehNormalized, kehNormalized, zwnjHandled } = usePersianText();
    expect(normalized.value).toBe('');
    expect(yehNormalized.value).toBe('');
    expect(kehNormalized.value).toBe('');
    expect(zwnjHandled.value).toBe('');
  });

  it('should normalize yeh variations', () => {
    const { yehNormalized } = usePersianText('سلامي');
    expect(yehNormalized.value).toBe('سلامی');
  });

  it('should normalize keh variations', () => {
    const { kehNormalized } = usePersianText('كتاب');
    expect(kehNormalized.value).toBe('کتاب');
  });

  it('should normalize all text', () => {
    const { normalized } = usePersianText('سلامي كتاب', {
      normalizeYeh: true,
      normalizeKeh: true
    });
    expect(normalized.value).toBe('سلامی کتاب');
  });

  it('should set text', () => {
    const { normalized, setText } = usePersianText();
    setText('جدید');
    expect(normalized.value).toBe('جدید');
  });

  it('should append text', () => {
    const { normalized, append, setText } = usePersianText();
    setText('سلام');
    append(' دنیا');
    expect(normalized.value).toBe('سلام دنیا');
  });

  it('should handle zwnj', () => {
    const { zwnjHandled } = usePersianText('میروم');
    expect(zwnjHandled.value).toBeTruthy();
  });
});
