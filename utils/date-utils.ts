import { addDays, format, isToday, parseISO } from 'date-fns';

export function isoAtHour(hour: number, offsetDays = 0) {
  const date = addDays(new Date(), offsetDays);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
}

export function formatClock(value: string | Date) {
  const date = typeof value === 'string' ? parseISO(value) : value;
  return format(date, 'HH:mm');
}

export function formatDay(value: string) {
  const date = parseISO(value);
  return isToday(date) ? 'Today' : format(date, 'EEE, MMM d');
}

export function addMinutesIso(value: string, minutes: number) {
  const date = parseISO(value);
  date.setMinutes(date.getMinutes() + minutes);
  return date.toISOString();
}
