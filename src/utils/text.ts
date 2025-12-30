import type { TextNormalizationOptions } from './types';

const YEH_VARIATIONS = ['ي', 'ی', 'ئ'] as const;

const KEH_VARIATIONS = ['ك', 'ک'] as const;

const STANDARD_YEH = 'ی';

const STANDARD_KEH = 'ک';

function normalizeYeh(text: string): string {
  return text.split('').map(char => {
    if (char === 'ي' || char === 'ی') {
      return STANDARD_YEH;
    }
    return char;
  }).join('');
}

function normalizeKeh(text: string): string {
  return text.split('').map(char => {
    return KEH_VARIATIONS.includes(char as any) ? STANDARD_KEH : char;
  }).join('');
}

function handleZWNJ(text: string): string {
  let result = text;

  const zwnjPairs: [string, string][] = [
    ['می‌', ''],
    ['نمی‌', ''],
    ['‌ها', ''],
    ['‌تر', ''],
    ['‌ترین', ''],
  ];

  zwnjPairs.forEach(([prefix, suffix]) => {
    const regex = new RegExp(`${prefix}([^\\s]+)${suffix}`, 'g');
    result = result.replace(regex, `${prefix}$1${suffix ? '\u200c' + suffix : '\u200c'}`);
  });

  result = result.replace(/می‌(\S+?)/g, 'می‌$1');
  result = result.replace(/نمی‌(\S+?)/g, 'نمی‌$1');

  return result;
}

function normalizePersianText(text: string, options: TextNormalizationOptions = {}): string {
  const {
    normalizeYeh: normYeh = true,
    normalizeKeh: normKeh = true,
    handleZWNJ: handleZwnj = true
  } = options;

  let result = text;

  if (normYeh) {
    result = normalizeYeh(result);
  }

  if (normKeh) {
    result = normalizeKeh(result);
  }

  if (handleZwnj) {
    result = handleZWNJ(result);
  }

  return result;
}

export {
  YEH_VARIATIONS,
  KEH_VARIATIONS,
  STANDARD_YEH,
  STANDARD_KEH,
  normalizeYeh,
  normalizeKeh,
  handleZWNJ,
  normalizePersianText
};
