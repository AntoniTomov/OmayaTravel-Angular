import { TOUR_DETAIL_CONTENT, tourDepartureDate } from '../../shared/content/tour-content';
import { formatDateRange, placesLeftStatus, tileMonth } from './departure-availability';

describe('placesLeftStatus', () => {
  it('maps each stored value to what the row shows', () => {
    expect(placesLeftStatus(undefined)).toEqual({ kind: 'many' });
    expect(placesLeftStatus(4)).toEqual({ kind: 'few', count: 4 });
    expect(placesLeftStatus(3)).toEqual({ kind: 'few', count: 3 });
    expect(placesLeftStatus(2)).toEqual({ kind: 'few', count: 2 });
    expect(placesLeftStatus(1)).toEqual({ kind: 'one' });
    expect(placesLeftStatus('full')).toEqual({ kind: 'full' });
  });

  it('treats anything else as the default', () => {
    for (const value of [0, 5, 12, -1, '3', 'FULL', null]) {
      expect(placesLeftStatus(value)).toEqual({ kind: 'many' });
    }
  });
});

describe('formatDateRange', () => {
  it('names the month and year once when they repeat', () => {
    expect(formatDateRange(new Date(2027, 8, 10), new Date(2027, 8, 18), 'en-GB')).toBe(
      '10 – 18 September 2027',
    );
    expect(formatDateRange(new Date(2027, 1, 24), new Date(2027, 2, 4), 'en-GB')).toBe(
      '24 February – 4 March 2027',
    );
    expect(formatDateRange(new Date(2027, 11, 28), new Date(2028, 0, 5), 'en-GB')).toBe(
      '28 December 2027 – 5 January 2028',
    );
  });
});

describe('tour placesLeft data', () => {
  it('only keys real departure dates', () => {
    const strays: string[] = [];

    for (const tour of TOUR_DETAIL_CONTENT) {
      const dates = tour.departures.map(tourDepartureDate);

      for (const iso of Object.keys(tour.placesLeft ?? {})) {
        if (!dates.includes(iso)) {
          strays.push(`${tour.slug}: ${iso}`);
        }
      }
    }

    expect(strays).toEqual([]);
  });
});

describe('tileMonth', () => {
  it('shows a short month name in both locales, never a number', () => {
    expect(tileMonth(new Date(2027, 3, 21), 'bg-BG')).toBe('апр');
    expect(tileMonth(new Date(2027, 4, 26), 'bg-BG')).toBe('май');
    expect(tileMonth(new Date(2027, 8, 10), 'bg-BG')).toBe('сеп');
    expect(tileMonth(new Date(2027, 1, 24), 'en-GB')).toBe('Feb');
  });
});
