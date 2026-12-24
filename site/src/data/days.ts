/** The library is open on Wednesday and Saturday. */
const HOURS: Record<number, string> = { 3: '16:00 to 20:00', 6: '10:00 to 14:00' };

export interface OpenDay {
  value: string;
  label: string;
  hours: string;
}

const describe = (date: Date): OpenDay => ({
  value: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
  label: date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', ''),
  hours: HOURS[date.getDay()],
});

/** The next open days, starting tomorrow. */
export function openDays(from: Date, count = 4): OpenDay[] {
  const days: OpenDay[] = [];
  const day = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (days.length < count) {
    day.setDate(day.getDate() + 1);
    if (HOURS[day.getDay()]) days.push(describe(day));
  }
  return days;
}

/** One week later: the same weekday, so the library is open. */
export function bringBack(value: string): OpenDay {
  const [year, month, day] = value.split('-').map(Number);
  return describe(new Date(year, month - 1, day + 7));
}

export const findDay = (value: string): OpenDay => {
  const [year, month, day] = value.split('-').map(Number);
  return describe(new Date(year, month - 1, day));
};
