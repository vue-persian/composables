export type Direction = 'rtl' | 'ltr';

export interface PersianNumberOptions {
  thousandSeparator?: string;
  decimalSeparator?: string;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export interface PersianCurrencyOptions {
  unit?: 'rial' | 'toman';
  separator?: string;
  decimals?: number;
  showUnit?: boolean;
}

export type DateFormat = 'full' | 'long' | 'short' | 'time' | 'datetime';

export interface PersianDateOptions {
  format?: DateFormat;
  showYear?: boolean;
  showMonth?: boolean;
  showDay?: boolean;
  showWeekday?: boolean;
}

export interface TextNormalizationOptions {
  normalizeYeh?: boolean;
  normalizeKeh?: boolean;
  handleZWNJ?: boolean;
}

export interface JalaliDate {
  jy: number;
  jm: number;
  jd: number;
}
