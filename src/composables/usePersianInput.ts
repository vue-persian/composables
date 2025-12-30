import { ref, computed } from 'vue';
import { toPersianDigits } from '../utils/digits';
import { normalizePersianText } from '../utils/text';
import type { TextNormalizationOptions } from '../utils/types';

interface UsePersianInputOptions {
  autoConvert?: boolean;
  normalize?: boolean;
  textOptions?: TextNormalizationOptions;
}

function usePersianInput(options: UsePersianInputOptions = {}) {
  const { autoConvert = true, normalize = false, textOptions = {} } = options;

  const value = ref('');

  const inputAttrs = computed(() => ({
    value: value.value,
    dir: 'rtl'
  }));

  const handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    let inputValue = target.value;

    if (autoConvert) {
      inputValue = toPersianDigits(inputValue);
    }

    if (normalize) {
      inputValue = normalizePersianText(inputValue, textOptions);
    }

    value.value = inputValue;
  };

  const handlePaste = (event: ClipboardEvent) => {
    event.preventDefault();
    const pastedText = event.clipboardData?.getData('text') || '';

    let processedText = pastedText;

    if (autoConvert) {
      processedText = toPersianDigits(processedText);
    }

    if (normalize) {
      processedText = normalizePersianText(processedText, textOptions);
    }

    const selectionStart = (event.target as HTMLInputElement).selectionStart || 0;
    const selectionEnd = (event.target as HTMLInputElement).selectionEnd || 0;
    const currentValue = value.value;

    value.value =
      currentValue.slice(0, selectionStart) +
      processedText +
      currentValue.slice(selectionEnd);
  };

  return {
    value,
    inputAttrs,
    handleInput,
    handlePaste
  };
}

export { usePersianInput };
