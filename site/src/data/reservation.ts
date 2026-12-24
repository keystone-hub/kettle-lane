import { useState } from 'react';

export interface Reservation {
  day: string;
  name: string;
  email: string;
  phone: string;
}

const EMPTY: Reservation = { day: '', name: '', email: '', phone: '' };
const keyOf = (toolId: string) => `reservation-${toolId}`;

const read = (toolId: string): Reservation => {
  try {
    return { ...EMPTY, ...JSON.parse(sessionStorage.getItem(keyOf(toolId)) ?? '{}') };
  } catch {
    return EMPTY;
  }
};

/** What someone filled in so far. It stays in this browser tab and is sent nowhere. */
export function useReservation(toolId: string) {
  const [reservation, setReservation] = useState(() => read(toolId));

  const save = (change: Partial<Reservation>) => {
    const next = { ...reservation, ...change };
    setReservation(next);
    sessionStorage.setItem(keyOf(toolId), JSON.stringify(next));
  };

  return [reservation, save] as const;
}
