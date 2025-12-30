import { ref, computed } from 'vue';
import { formatNumber, toPersianDigits } from '../utils/digits';
import type { PersianCurrencyOptions } from '../utils/types';

function usePersianCurrency(initialAmount: number = 0, options: PersianCurrencyOptions = {}) {
  const amount = ref(initialAmount);

  const unitLabel = computed(() => {
    const unit = options.unit || 'toman';
    return unit === 'rial' ? 'ریال' : 'تومان';
  });

  const currency = computed(() => {
    const { unit = 'toman', separator = '٬', showUnit = true } = options;

    let displayAmount = amount.value;

    if (unit === 'toman') {
      displayAmount = amount.value / 10;
    }

    const formatted = formatNumber(displayAmount, {
      thousandSeparator: separator,
      decimals: 0
    });

    const persianFormatted = toPersianDigits(formatted);

    return showUnit ? `${persianFormatted} ${unitLabel.value}` : persianFormatted;
  });

  const setAmount = (value: number) => {
    amount.value = value;
  };

  const convertUnit = () => {
    options.unit = options.unit === 'rial' ? 'toman' : 'rial';
  };

  return {
    currency,
    setAmount,
    convertUnit,
    unitLabel
  };
}

export { usePersianCurrency };
