import { describe, it, expect, beforeEach } from 'vitest';
import { usePersianInput } from '../../src/composables/usePersianInput';

describe('usePersianInput', () => {
  it('should initialize with empty value', () => {
    const { value } = usePersianInput();
    expect(value.value).toBe('');
  });

  it('should have rtl input attrs', () => {
    const { inputAttrs } = usePersianInput();
    expect(inputAttrs.value.dir).toBe('rtl');
  });

  it('should handle input and convert digits', () => {
    const { value, handleInput } = usePersianInput({ autoConvert: true });
    const event = { target: { value: '123' } } as any;
    handleInput(event);
    expect(value.value).toBe('۱۲۳');
  });

  it('should handle input without conversion', () => {
    const { value, handleInput } = usePersianInput({ autoConvert: false });
    const event = { target: { value: '123' } } as any;
    handleInput(event);
    expect(value.value).toBe('123');
  });

  it('should handle input with normalization', () => {
    const { value, handleInput } = usePersianInput({
      autoConvert: true,
      normalize: true
    });
    const event = { target: { value: 'سلامي' } } as any;
    handleInput(event);
    expect(value.value).toBe('سلامی');
  });

  it('should handle paste and convert digits', () => {
    const { value, handlePaste } = usePersianInput({ autoConvert: true });
    const clipboardEvent = {
      clipboardData: {
        getData: () => '456'
      },
      preventDefault: () => {}
    } as any;
    (clipboardEvent.target as HTMLInputElement) = { selectionStart: 0, selectionEnd: 0 };
    handlePaste(clipboardEvent);
    expect(value.value).toBe('۴۵۶');
  });

  it('should handle paste with normalization', () => {
    const { value, handlePaste } = usePersianInput({
      autoConvert: true,
      normalize: true
    });
    const clipboardEvent = {
      clipboardData: {
        getData: () => 'كتاب'
      },
      preventDefault: () => {}
    } as any;
    (clipboardEvent.target as HTMLInputElement) = { selectionStart: 0, selectionEnd: 0 };
    handlePaste(clipboardEvent);
    expect(value.value).toBe('کتاب');
  });
});
