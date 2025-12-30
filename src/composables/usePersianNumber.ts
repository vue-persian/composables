import { ref, computed } from 'vue';
import { formatNumber, toPersianDigits } from '../utils/digits';
import type { PersianNumberOptions } from '../utils/types';

function usePersianNumber(initialValue: number | string = 0, options: PersianNumberOptions = {}) {
  const numberValue = ref(Number(initialValue) || 0);

  const formatted = computed(() => {
    const formattedValue = formatNumber(numberValue.value, options);
    return toPersianDigits(formattedValue);
  });

  const setNumber = (value: number | string) => {
    numberValue.value = Number(value) || 0;
  };

  return {
    formatted,
    setNumber
  };
}

export { usePersianNumber };
