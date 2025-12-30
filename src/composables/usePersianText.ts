import { ref, computed } from 'vue';
import { normalizeYeh, normalizeKeh, handleZWNJ, normalizePersianText } from '../utils/text';
import type { TextNormalizationOptions } from '../utils/types';

function usePersianText(initialText: string = '', options: TextNormalizationOptions = {}) {
  const text = ref(initialText);

  const normalized = computed(() => normalizePersianText(text.value, options));

  const yehNormalized = computed(() => normalizeYeh(text.value));

  const kehNormalized = computed(() => normalizeKeh(text.value));

  const zwnjHandled = computed(() => handleZWNJ(text.value));

  const setText = (value: string) => {
    text.value = value;
  };

  const append = (value: string) => {
    text.value += value;
  };

  return {
    normalized,
    yehNormalized,
    kehNormalized,
    zwnjHandled,
    setText,
    append
  };
}

export { usePersianText };
