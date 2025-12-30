import { ref, computed } from 'vue';
import { toPersianDigits, toWesternDigits, hasPersianDigits as hasPersian } from '../utils/digits';

function usePersianDigits(initialValue: string | number = '') {
  const persian = ref(toPersianDigits(initialValue));

  const western = computed(() => toWesternDigits(persian.value));

  const setPersian = (value: string | number) => {
    persian.value = toPersianDigits(value);
  };

  const toWestern = () => western.value;

  const hasPersianDigits = computed(() => hasPersian(persian.value));

  return {
    persian,
    western,
    setPersian,
    toWestern,
    hasPersianDigits
  };
}

export { usePersianDigits };
