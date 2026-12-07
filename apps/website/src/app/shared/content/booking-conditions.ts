import { TourDetailContent, TourFaqItem } from './tour-content';

/**
 * The general booking terms, as an FAQ entry.
 *
 * These facts live in the Terms and Conditions page and were previously invisible on the tour
 * pages, where someone actually decides to book. This is a *summary that points at* the terms
 * rather than a copy of them: the authored terms carry qualifiers ("in general", "may vary
 * depending on the destination") that a duplicate would silently drop, and two copies of a payment
 * policy eventually disagree with each other. **If the Terms page changes, change this too.**
 */
export const BOOKING_CONDITIONS_FAQ: TourFaqItem = {
  question: 'What are the booking and cancellation conditions?',
  answer: [
    "**If we cancel** for any reason, including not enough people booking, you get back everything you've paid, deposit included, within 14 days. If you'd rather, you can take credit towards another trip instead.",
    '**If you cancel:**',
  ],
  bullets: [
    'More than 45 days before departure: your deposit becomes credit for any Omaya trip within 12 months (minus a €100 admin fee).',
    '45–30 days: full refund minus the deposit.',
    '29–20 days: we keep the deposit and refund 30% of the rest.',
    'Under 20 days: no refund.',
  ],
  afterBullets: [
    'A 25% deposit secures your place, due within 7 days of confirmation. The balance is due 60 days before departure. Some tours carry different terms, which we confirm when you book.',
    'We strongly recommend purchasing comprehensive travel insurance at the time of paying your deposit. A good policy will cover cancellations due to illness, injury, and other unforeseen events, protecting you in situations where our standard policy cannot provide a refund.',
  ],
};

/**
 * The same summary for Amelia, laid out like Omaya's and addressing the reader as "ти" like the
 * rest of Amelia's pages. Its terms are Bulgarian and are not a translation of Omaya's: the refund
 * ladder differs (29–14 days and under 14, against 29–20 and under 20), and the Общи условия give no
 * refund deadline of their own, so none is promised here. **If the Общи условия page changes,
 * change this too.**
 */
export const AMELIA_BOOKING_CONDITIONS_FAQ: TourFaqItem = {
  question: 'Какви са условията за резервация и анулиране?',
  answer: [
    '**Ако ние анулираме пътуването**, например защото не се е събрал минималният брой участнички, ще те уведомим не по-късно от 45 дни преди отпътуване и ще ти възстановим всички платени суми, включително депозита. Ако предпочиташ, вместо това можеш да избереш друго пътуване, когато има такава възможност.',
    '**Ако ти анулираш:**',
  ],
  bullets: [
    'Повече от 45 дни преди отпътуване: депозитът не се връща, но можеш да го използваш като кредит за бъдещо пътуване, след приспадане на административна такса от 100 евро.',
    '45–30 дни: възстановяваме платената сума без депозита.',
    '29–14 дни: възстановяваме 30% от платената сума без депозита.',
    'По-малко от 14 дни: сумата не се възстановява.',
  ],
  afterBullets: [
    'Мястото ти в групата се потвърждава с депозит от 25% от цената на пътуването, който трябва да бъде заплатен до 7 дни след получаване на писменото потвърждение от наша страна.',
    'Остатъкът от сумата се заплаща най-късно 60 дни преди датата на отпътуване.',
    'Имай предвид, че някои услуги, като вътрешни полети, разрешителни или настаняване в хотели през пиковия сезон, може да изискват пълно предплащане и да имат специални условия за анулация. Ако това се отнася за твоето пътуване, ще те информираме предварително още при резервацията.',
    'Медицинската застраховка е включена в цената на пътуването, но не покрива отказ от пътуване. Затова препоръчваме да сключиш допълнителна застраховка „Отмяна на пътуване“ още при заплащането на депозита.',
    'Тя може да ти осигури защита при заболяване, злополука и други непредвидени обстоятелства, които биха възпрепятствали пътуването ти и при които условията ни не предвиждат възстановяване на заплатените суми.',
  ],
};

/**
 * The FAQ shown on a tour page: whatever the content team authored, followed by the booking
 * conditions. Every tour therefore has at least one entry, which is why the FAQ tab is always
 * available.
 *
 * Both the rendered accordion and the `FAQPage` structured data read from here, so what a visitor
 * sees and what search engines are told cannot drift apart.
 */
export function tourFaqItems(
  tour: TourDetailContent,
  siteId: 'omaya' | 'amelia' = 'omaya',
): readonly TourFaqItem[] {
  const bookingConditions =
    siteId === 'amelia' ? AMELIA_BOOKING_CONDITIONS_FAQ : BOOKING_CONDITIONS_FAQ;

  return [...(tour.faq?.items ?? []), bookingConditions];
}

export function tourFaqHeading(tour: TourDetailContent): string {
  return tour.faq?.heading ?? 'Before you book';
}

export function tourFaqIntro(tour: TourDetailContent): string {
  return (
    tour.faq?.intro ??
    'The practical details worth knowing before you reserve a place. Ask us anything else — we answer every enquiry personally.'
  );
}
