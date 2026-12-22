import {
  Component,
  ElementRef,
  QueryList,
  ViewChild,
  ViewChildren,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActiveSite } from '../../../../sites/active-site';
import { OmayaAnalytics } from '../../../shared/analytics/omaya-analytics';
import {
  FeaturedTripMobileSrcsetPipe,
  FeaturedTripWideSrcsetPipe,
} from '../../../shared/content/tour-web-image.pipe';
import { OmayaI18n } from '../../../shared/i18n/omaya-i18n';

interface FeaturedTrip {
  eyebrow: string;
  title: string;
  price: string;
  /** False when the price is a note such as "coming soon", which takes no "per person". */
  hasAmount: boolean;
  duration: string;
  description: string;
  target: string;
  image: {
    src: string;
    sizes: string;
    width: number;
    height: number;
    alt: string;
    loading: 'lazy';
    fetchPriority: 'auto';
  };
}

@Component({
  selector: 'app-featured-trips',
  imports: [RouterLink, FeaturedTripMobileSrcsetPipe, FeaturedTripWideSrcsetPipe],
  templateUrl: './featured-trips.html',
  styleUrl: './featured-trips.scss',
})
export class FeaturedTrips {
  @ViewChild('carousel') private readonly carousel?: ElementRef<HTMLElement>;
  @ViewChild('track') private readonly track?: ElementRef<HTMLElement>;
  @ViewChildren('tripCard') private readonly tripCards!: QueryList<ElementRef<HTMLElement>>;
  protected readonly i18n = inject(OmayaI18n);
  private readonly analytics = inject(OmayaAnalytics);
  private readonly activeSite = inject(ActiveSite);
  private dragStartX = 0;
  private dragStartScrollLeft = 0;
  private isDragging = false;
  private didDrag = false;
  private suppressClickUntil = 0;

  /** A shuffled order of the featured tours' indexes, set in the browser; null keeps the listed order. */
  private readonly shuffledOrder = signal<readonly number[] | null>(null);

  protected readonly trips = computed<readonly FeaturedTrip[]>(() => {
    const trips = this.activeSite.site().content.featuredTours.map((trip) => ({
      eyebrow: trip.categoryLabel ?? trip.category,
      title: trip.title,
      price: trip.price,
      hasAmount: /\d/.test(trip.price),
      duration: trip.duration,
      description: trip.excerpt,
      target: trip.target,
      image: this.buildCardImage(trip.image, trip.alt),
    }));
    const order = this.shuffledOrder();

    return order?.length === trips.length ? order.map((index) => trips[index]) : trips;
  });
  protected readonly title = computed(
    () =>
      this.activeSite.site().content.featuredToursTitle ??
      this.i18n.t('homepage.featuredTripsTitle'),
  );
  protected readonly activeTripIndex = signal(0);

  constructor() {
    // The homepage is prerendered, so shuffling on the server would bake one order into the HTML
    // for every visitor. Shuffle after the first render in the browser instead.
    afterNextRender(() => {
      const content = this.activeSite.site().content;

      if (content.shuffleFeaturedTours) {
        this.shuffledOrder.set(shuffledIndexes(content.featuredTours.length));
      }
    });
  }

  protected shiftTrip(direction: -1 | 1): void {
    const carousel = this.carousel?.nativeElement;
    const nearestIndex = carousel ? this.findNearestTripIndex(carousel) : null;
    const targetIndex = this.clampIndex((nearestIndex ?? this.activeTripIndex()) + direction);
    const targetCard = this.tripCards.get(targetIndex)?.nativeElement;

    if (!carousel || !targetCard || targetIndex === nearestIndex) {
      return;
    }

    carousel.scrollTo?.({
      left: this.getCardScrollLeft(targetCard),
      behavior: 'smooth',
    });

    this.activeTripIndex.set(targetIndex);
    this.analytics.trackEvent('browse_featured_trips', {
      direction: direction === 1 ? 'next' : 'previous',
      active_index: targetIndex,
    });
  }

  protected handleFeaturedTripClick(event: MouseEvent, trip: FeaturedTrip): void {
    if (Date.now() < this.suppressClickUntil) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }

    this.analytics.trackEvent('select_item', {
      item_id: trip.target,
      item_name: trip.title,
      item_category: trip.eyebrow,
      source: 'featured_trips',
    });
  }

  protected syncActiveTripFromScroll(event: Event): void {
    const carousel = event.currentTarget as HTMLElement | null;

    if (!carousel) {
      return;
    }

    const nearestIndex = this.findNearestTripIndex(carousel);

    if (nearestIndex === null) {
      return;
    }

    this.activeTripIndex.set(nearestIndex);
  }

  protected startDrag(event: PointerEvent): void {
    const carousel = event.currentTarget as HTMLElement | null;

    if (!carousel || event.button !== 0) {
      return;
    }

    this.isDragging = true;
    this.didDrag = false;
    this.dragStartX = event.clientX;
    this.dragStartScrollLeft = carousel.scrollLeft;
    carousel.classList.add('featured-trips__carousel--dragging');
  }

  protected drag(event: PointerEvent): void {
    const carousel = event.currentTarget as HTMLElement | null;

    if (!carousel || !this.isDragging) {
      return;
    }

    const dragDistance = event.clientX - this.dragStartX;

    if (Math.abs(dragDistance) > 6 && !this.didDrag) {
      this.didDrag = true;
      // Capture only once the pointer has actually travelled. Capturing on pointerdown retargets
      // the follow-up click to the carousel, so a plain tap on a card never reached the card's
      // link and the tour page never opened.
      carousel.setPointerCapture(event.pointerId);
    }

    if (this.didDrag) {
      event.preventDefault();
    }

    carousel.scrollLeft = this.dragStartScrollLeft - dragDistance;
  }

  protected endDrag(event: PointerEvent): void {
    const carousel = event.currentTarget as HTMLElement | null;

    if (!carousel) {
      return;
    }

    this.isDragging = false;
    carousel.classList.remove('featured-trips__carousel--dragging');

    if (carousel.hasPointerCapture(event.pointerId)) {
      carousel.releasePointerCapture(event.pointerId);
    }

    if (this.didDrag) {
      this.suppressClickUntil = Date.now() + 250;
      this.didDrag = false;
    }

    const nearestIndex = this.findNearestTripIndex(carousel);

    if (nearestIndex === null) {
      return;
    }

    const targetCard = this.tripCards.get(nearestIndex)?.nativeElement;

    if (targetCard) {
      carousel.scrollTo?.({
        left: this.getCardScrollLeft(targetCard),
        behavior: 'smooth',
      });
    }
  }

  private findNearestTripIndex(carousel: HTMLElement): number | null {
    let nearestIndex: number | null = null;
    let nearestDistance = Number.POSITIVE_INFINITY;

    this.tripCards.forEach((card, index) => {
      const distance = Math.abs(this.getCardScrollLeft(card.nativeElement) - carousel.scrollLeft);

      if (distance < nearestDistance) {
        nearestIndex = index;
        nearestDistance = distance;
      }
    });

    return nearestIndex;
  }

  private getCardScrollLeft(card: HTMLElement): number {
    return card.offsetLeft - (this.track?.nativeElement.offsetLeft ?? 0);
  }

  private clampIndex(index: number): number {
    return Math.max(0, Math.min(index, this.trips().length - 1));
  }

  private buildCardImage(src: string, alt: string): FeaturedTrip['image'] {
    return {
      src,
      alt,
      width: 1200,
      height: 900,
      sizes: '(min-width: 70rem) 32vw, (min-width: 44rem) 48vw, 100vw',
      loading: 'lazy',
      fetchPriority: 'auto',
    };
  }
}

/** Fisher–Yates shuffle of `0 … length - 1`. */
function shuffledIndexes(length: number): number[] {
  const indexes = Array.from({ length }, (_, index) => index);

  for (let i = indexes.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indexes[i], indexes[j]] = [indexes[j], indexes[i]];
  }

  return indexes;
}
