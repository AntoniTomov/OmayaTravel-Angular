/**
 * Pure helpers for the "Dates & availability" section on tour pages, kept out of the
 * component so they can be tested without rendering it.
 */

/**
 * What a departure row shows in its middle column. `many` is the default, "5+ places left";
 * `count` is a published number of 5 or more, shown as it is ("10", "8+").
 */
export type PlacesLeftStatus =
  | { kind: 'many' }
  | { kind: 'count'; count: string }
  | { kind: 'few'; count: 2 | 3 | 4 }
  | { kind: 'one' }
  | { kind: 'full' }
  | { kind: 'closed' };

/** Full and closed departures can no longer be booked, so their rows offer no Enquire. */
export function isBookable(places: PlacesLeftStatus): boolean {
  return places.kind !== 'full' && places.kind !== 'closed';
}

/**
 * Reads one departure's `placesLeft` entry. Anything that is not one of the stored values —
 * a missing key, a typo, a number out of range — falls back to the default.
 */
export function placesLeftStatus(value: unknown): PlacesLeftStatus {
  switch (value) {
    case 'full':
      return { kind: 'full' };
    case 'closed':
      return { kind: 'closed' };
    case 1:
      return { kind: 'one' };
    case 2:
    case 3:
    case 4:
      return { kind: 'few', count: value };
  }

  if (typeof value === 'number' && Number.isInteger(value) && value >= 5) {
    return { kind: 'count', count: String(value) };
  }

  const plus = typeof value === 'string' ? /^(\d+)\+$/.exec(value) : null;

  if (plus && Number(plus[1]) >= 5) {
    return { kind: 'count', count: value as string };
  }

  return { kind: 'many' };
}

/**
 * The month on a departure's date tile: "Sept" in English, "апр" in Bulgarian. Bulgarian's
 * `month: 'short'` is the month's number ("04"), so it takes the first three letters of the
 * full name instead, which are the standard Bulgarian abbreviations (яну, фев … сеп … дек).
 */
export function tileMonth(date: Date, locale: string): string {
  if (locale.startsWith('bg')) {
    return date.toLocaleDateString(locale, { month: 'long' }).slice(0, 3);
  }

  return date.toLocaleDateString(locale, { month: 'short' });
}

/**
 * A departure's dates as one range with a spaced en dash, naming the month and year only once
 * where they repeat:
 *
 * - same month:  10 – 18 September 2027
 * - same year:   24 February – 4 March 2027
 * - across years: 28 December 2027 – 5 January 2028
 */
export function formatDateRange(start: Date, end: Date, locale: string): string {
  const full = (date: Date) =>
    date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });

  if (start.getFullYear() !== end.getFullYear()) {
    return `${full(start)} – ${full(end)}`;
  }

  if (start.getMonth() !== end.getMonth()) {
    return `${start.toLocaleDateString(locale, { day: 'numeric', month: 'long' })} – ${full(end)}`;
  }

  return `${start.toLocaleDateString(locale, { day: 'numeric' })} – ${full(end)}`;
}
