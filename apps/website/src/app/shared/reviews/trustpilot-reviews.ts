import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { TRUSTPILOT_PROFILE_URL, trustpilotReviewsFor } from '../content/trustpilot-reviews';

/** More reviews than fit in one row turn the grid into a slider. */
const SLIDER_THRESHOLD = 3;

@Component({
  selector: 'omaya-trustpilot-reviews',
  templateUrl: './trustpilot-reviews.html',
  styleUrl: './trustpilot-reviews.scss',
})
export class TrustpilotReviews {
  readonly destination = input.required<string>();

  protected readonly profileUrl = TRUSTPILOT_PROFILE_URL;
  protected readonly stars = [1, 2, 3, 4, 5] as const;
  protected readonly reviews = computed(() => trustpilotReviewsFor(this.destination()));
  protected readonly isSlider = computed(() => this.reviews().length > SLIDER_THRESHOLD);

  /** Reviews whose text the stylesheet cuts short, by author: only these get "Read more". */
  protected readonly clamped = signal<ReadonlySet<string>>(new Set());
  /** Reviews the reader has opened in full, by author. */
  protected readonly expanded = signal<ReadonlySet<string>>(new Set());
  protected readonly atStart = signal(true);
  protected readonly atEnd = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly track = viewChild<ElementRef<HTMLElement>>('track');
  private readonly texts = viewChildren<ElementRef<HTMLElement>>('reviewText');

  constructor() {
    const destroyRef = inject(DestroyRef);

    // How many lines fit depends on the card's width, so measure in the browser after layout and
    // again whenever the reviews change size (a resize, a phone turning, a font arriving).
    afterNextRender(() => {
      this.measure();
      const observer = new ResizeObserver(() => this.measure());
      observer.observe(this.host.nativeElement);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  protected isExpanded(author: string): boolean {
    return this.expanded().has(author);
  }

  protected toggle(author: string): void {
    this.expanded.update((current) => {
      const next = new Set(current);
      if (!next.delete(author)) {
        next.add(author);
      }
      return next;
    });
  }

  protected slide(direction: -1 | 1): void {
    const track = this.track()?.nativeElement;
    const card = track?.firstElementChild as HTMLElement | null | undefined;
    if (!track || !card) {
      return;
    }

    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }

  protected onScroll(): void {
    this.updateEnds();
  }

  private measure(): void {
    const clamped = new Set<string>();
    for (const { nativeElement: text } of this.texts()) {
      const author = text.dataset['author'] ?? '';
      // An opened review is not clamped now, so keep whatever it measured while it was closed.
      if (
        this.isExpanded(author)
          ? this.clamped().has(author)
          : text.scrollHeight > text.clientHeight + 1
      ) {
        clamped.add(author);
      }
    }

    const previous = this.clamped();
    if (clamped.size !== previous.size || [...clamped].some((author) => !previous.has(author))) {
      this.clamped.set(clamped);
    }
    this.updateEnds();
  }

  private updateEnds(): void {
    const track = this.track()?.nativeElement;
    if (!track) {
      return;
    }
    this.atStart.set(track.scrollLeft <= 1);
    this.atEnd.set(track.scrollLeft + track.clientWidth >= track.scrollWidth - 1);
  }
}
