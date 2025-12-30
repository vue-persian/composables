import type { PersianNumberOptions } from './types';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'] as const;

const WESTERN_DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'] as const;

type PersianDigit = typeof PERSIAN_DIGITS[number];
type WesternDigit = typeof WESTERN_DIGITS[number];

function toPersianDigits(value: string | number | number[] | string[]): string {
  const str = String(value);
  return str.split('').map(char => {
    const index = WESTERN_DIGITS.indexOf(char as WesternDigit);
    return index !== -1 ? PERSIAN_DIGITS[index] : char;
  }).join('');
}

function toWesternDigits(value: string): string {
  return value.split('').map(char => {
    const index = PERSIAN_DIGITS.indexOf(char as PersianDigit);
    return index !== -1 ? WESTERN_DIGITS[index] : char;
  }).join('');
}

function hasPersianDigits(str: string): boolean {
  return PERSIAN_DIGITS.some(digit => str.includes(digit));
}

function formatNumber(
  value: number,
  options: PersianNumberOptions = {}
): string {
  const {
    thousandSeparator = '٬',
    decimalSeparator = '٫',
    prefix = '',
    suffix = '',
    decimals = 0
  } = options;

  let num = decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));

  const parts = num.split('.');
  const integerPart = parts[0];
  const decimalPart = parts[1];

  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSeparator);
  const formattedDecimal = decimalPart ? `${decimalSeparator}${decimalPart}` : '';

  const formatted = `${prefix}${formattedInteger}${formattedDecimal}${suffix}`;

  return toPersianDigits(formatted);
}

export {
  PERSIAN_DIGITS,
  WESTERN_DIGITS,
  toPersianDigits,
  toWesternDigits,
  hasPersianDigits,
  formatNumber
};
