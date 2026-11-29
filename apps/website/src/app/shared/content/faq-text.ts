/**
 * Bold runs in FAQ answers, marked in the content with `**…**`.
 *
 * Kept apart from `tour-content.ts` on purpose: the structured-data builders are in the initial
 * bundle, and importing a function from the tour content file pulls every tour's copy in with it.
 */

/** A run of FAQ text, bold where the source wrapped it in `**…**`. */
export interface FaqTextSegment {
  text: string;
  bold: boolean;
}

/** Splits FAQ text on `**…**` markers so the page can render those runs in bold. */
export function faqTextSegments(text: string): readonly FaqTextSegment[] {
  return text
    .split('**')
    .map((part, index) => ({ text: part, bold: index % 2 === 1 }))
    .filter((segment) => segment.text.length > 0);
}

/** FAQ text with the `**…**` markers removed, for structured data and other plain-text uses. */
export function faqPlainText(text: string): string {
  return text.replaceAll('**', '');
}
