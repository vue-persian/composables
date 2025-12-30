import { describe, it, expect } from 'vitest';
import { useDirection } from '../../src/composables/useDirection';

describe('useDirection', () => {
  it('should initialize with default rtl direction', () => {
    const { direction, isRtl } = useDirection();
    expect(direction.value).toBe('rtl');
    expect(isRtl.value).toBe(true);
  });

  it('should initialize with custom direction', () => {
    const { direction, isRtl } = useDirection('ltr');
    expect(direction.value).toBe('ltr');
    expect(isRtl.value).toBe(false);
  });

  it('should set direction', () => {
    const { direction, setDirection } = useDirection();
    setDirection('ltr');
    expect(direction.value).toBe('ltr');
  });

  it('should toggle direction', () => {
    const { direction, toggleDirection } = useDirection('rtl');
    toggleDirection();
    expect(direction.value).toBe('ltr');
    toggleDirection();
    expect(direction.value).toBe('rtl');
  });

  it('should update isRtl correctly', () => {
    const { direction, isRtl, setDirection } = useDirection();
    expect(isRtl.value).toBe(true);
    setDirection('ltr');
    expect(isRtl.value).toBe(false);
  });
});
