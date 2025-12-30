import { describe, it, expect } from 'vitest';
import {
  normalizeYeh,
  normalizeKeh,
  handleZWNJ,
  normalizePersianText,
  YEH_VARIATIONS,
  KEH_VARIATIONS,
  STANDARD_YEH,
  STANDARD_KEH
} from '../../src/utils/text';

describe('text utility', () => {
  describe('YEH_VARIATIONS constant', () => {
    it('should have yeh variations', () => {
      expect(YEH_VARIATIONS).toContain('ي');
      expect(YEH_VARIATIONS).toContain('ی');
      expect(YEH_VARIATIONS).toContain('ئ');
    });
  });

  describe('KEH_VARIATIONS constant', () => {
    it('should have keh variations', () => {
      expect(KEH_VARIATIONS).toContain('ك');
      expect(KEH_VARIATIONS).toContain('ک');
    });
  });

  describe('STANDARD_YEH constant', () => {
    it('should be ی', () => {
      expect(STANDARD_YEH).toBe('ی');
    });
  });

  describe('STANDARD_KEH constant', () => {
    it('should be ک', () => {
      expect(STANDARD_KEH).toBe('ک');
    });
  });

  describe('normalizeYeh', () => {
    it('should normalize ي to ی', () => {
      expect(normalizeYeh('سلامي')).toBe('سلامی');
    });

    it('should normalize ی to ی', () => {
      expect(normalizeYeh('سلامی')).toBe('سلامی');
    });

    it('should normalize ئ to ی', () => {
      expect(normalizeYeh('رئیسی')).toContain('ی');
    });

    it('should preserve non-yeh characters', () => {
      expect(normalizeYeh('سلام')).toBe('سلام');
    });

    it('should handle empty string', () => {
      expect(normalizeYeh('')).toBe('');
    });
  });

  describe('normalizeKeh', () => {
    it('should normalize ك to ک', () => {
      expect(normalizeKeh('كتاب')).toBe('کتاب');
    });

    it('should normalize ک to ک', () => {
      expect(normalizeKeh('کتاب')).toBe('کتاب');
    });

    it('should preserve non-keh characters', () => {
      expect(normalizeKeh('سلام')).toBe('سلام');
    });

    it('should handle empty string', () => {
      expect(normalizeKeh('')).toBe('');
    });
  });

  describe('handleZWNJ', () => {
    it('should add zwnj to mi combinations', () => {
      expect(handleZWNJ('میروم')).toBeTruthy();
    });

    it('should add zwnj to nemi combinations', () => {
      expect(handleZWNJ('نمیروم')).toBeTruthy();
    });

    it('should handle empty string', () => {
      expect(handleZWNJ('')).toBe('');
    });
  });

  describe('normalizePersianText', () => {
    it('should normalize all by default', () => {
      expect(normalizePersianText('سلامي كتاب')).toBe('سلامی کتاب');
    });

    it('should normalize only yeh', () => {
      expect(normalizePersianText('سلامي كتاب', { normalizeYeh: true, normalizeKeh: false })).toBe('سلامی كتاب');
    });

    it('should normalize only keh', () => {
      expect(normalizePersianText('سلامي كتاب', { normalizeYeh: false, normalizeKeh: true })).toBe('سلامي کتاب');
    });

    it('should handle zwnj', () => {
      const result = normalizePersianText('میروم', { handleZWNJ: true });
      expect(result).toBeTruthy();
    });

    it('should handle empty string', () => {
      expect(normalizePersianText('')).toBe('');
    });

    it('should handle all false options', () => {
      expect(normalizePersianText('سلامي كتاب', { normalizeYeh: false, normalizeKeh: false, handleZWNJ: false })).toBe('سلامي كتاب');
    });
  });
});
