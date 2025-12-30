import { ref, computed } from 'vue';
import { toJalaali, toGregorian } from 'jalaali-js';
import { toPersianDigits } from '../utils/digits';
import type { PersianDateOptions } from '../utils/types';

const PERSIAN_MONTHS = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند'
] as const;

const PERSIAN_DAYS = [
  'یک‌شنبه',
  'دوشنبه',
  'سه‌شنبه',
  'چهارشنبه',
  'پنج‌شنبه',
  'جمعه',
  'شنبه'
] as const;

function usePersianDate(initialDate?: Date, options: PersianDateOptions = {}) {
  const dateValue = ref(initialDate || new Date());

  const jalali = computed(() => toJalaali(dateValue.value));

  const persianDate = computed(() => {
    const { format = 'full', showYear = true, showMonth = true, showDay = true, showWeekday = true } = options;

    const jy = jalali.value.jy;
    const jm = jalali.value.jm;
    const jd = jalali.value.jd;
    const weekday = dateValue.value.getDay();

    const monthStr = PERSIAN_MONTHS[jm - 1] || '';
    const weekdayStr = PERSIAN_DAYS[weekday] || '';

    switch (format) {
      case 'full':
        return `${showWeekday ? weekdayStr + '، ' : ''}${showDay ? toPersianDigits(jd) + ' ' : ''}${showMonth ? monthStr : ''}${showYear ? ' ' + toPersianDigits(jy) : ''}`;
      case 'long':
        return `${showDay ? toPersianDigits(jd) + ' ' : ''}${showMonth ? monthStr : ''}${showYear ? ' ' + toPersianDigits(jy) : ''}`;
      case 'short':
        return `${showYear ? toPersianDigits(jy) + '/' : ''}${showMonth ? toPersianDigits(jm) + '/' : ''}${showDay ? toPersianDigits(jd) : ''}`;
      case 'time':
        const hours = dateValue.value.getHours();
        const minutes = dateValue.value.getMinutes();
        return `${toPersianDigits(hours)}:${toPersianDigits(minutes.toString().padStart(2, '0'))}`;
      case 'datetime':
        const time = `${toPersianDigits(dateValue.value.getHours())}:${toPersianDigits(dateValue.value.getMinutes().toString().padStart(2, '0'))}`;
        return `${showYear ? toPersianDigits(jy) + '/' : ''}${showMonth ? toPersianDigits(jm) + '/' : ''}${showDay ? toPersianDigits(jd) : ''} - ${time}`;
      default:
        return `${showYear ? toPersianDigits(jy) + '/' : ''}${showMonth ? toPersianDigits(jm) + '/' : ''}${showDay ? toPersianDigits(jd) : ''}`;
    }
  });

  const setToday = () => {
    dateValue.value = new Date();
  };

  const setJalaliDate = (year: number, month: number, day: number) => {
    const gregorian = toGregorian(year, month, day);
    dateValue.value = new Date(gregorian.gy, gregorian.gm - 1, gregorian.gd);
  };

  const toGregorianDate = () => {
    const j = jalali.value;
    return toGregorian(j.jy, j.jm, j.jd);
  };

  return {
    persianDate,
    jalali,
    setToday,
    setJalaliDate,
    toGregorian: toGregorianDate
  };
}

export { usePersianDate };
