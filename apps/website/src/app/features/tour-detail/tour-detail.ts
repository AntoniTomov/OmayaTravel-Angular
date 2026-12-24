import { DatePipe, NgClass, NgTemplateOutlet } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';

import { ActiveSite } from '../../../sites/active-site';
import { isSiteRouteEnabled } from '../../../sites/site-routes';
import { PublicBreadcrumbs } from '../../shared/breadcrumbs/public-breadcrumbs';
import {
  TourWebHeroMobileSrcsetPipe,
  TourWebImagePipe,
  TourWebImageSrcsetPipe,
  TourWebThumbnailSrcsetPipe,
} from '../../shared/content/tour-web-image.pipe';
import { DESTINATION_CONTENT } from '../../shared/content/destination-content';
import {
  TourDescriptionSegment,
  splitHighlightedDescription,
} from '../../shared/content/description-highlights';
import {
  tourFaqHeading,
  tourFaqIntro,
  tourFaqItems,
} from '../../shared/content/booking-conditions';
import { OmayaAnalytics } from '../../shared/analytics/omaya-analytics';
import { OmayaI18n } from '../../shared/i18n/omaya-i18n';
import { TrustpilotReviews } from '../../shared/reviews/trustpilot-reviews';
import { FormStatus } from '../../shared/forms/form-status';
import { submitPublicForm } from '../../shared/forms/public-form-api';
import {
  TourDeparture,
  TourDetailContent,
  TourFaqItem,
  TourHighlight,
  TourImage,
  TourIntroductionParagraph,
  TourItineraryDay,
  findTourBySlug,
} from '../../shared/content/tour-content';
import { faqTextSegments } from '../../shared/content/faq-text';

import { findTourRoute } from '../../shared/content/tour-routes';
import { TourMap } from './tour-map/tour-map';
import {
  PlacesLeftStatus,
  formatDateRange,
  placesLeftStatus,
  isBookable,
  tileMonth,
} from './departure-availability';

type TourTab = 'information' | 'tour-plan' | 'map' | 'gallery' | 'faq';

interface DepartureLabel {
  text: string;
  guaranteed: boolean;
}

interface TourTabDefinition {
  id: TourTab;
  label: string;
  icon: string;
}

interface TourDepartureWindow {
  start: Date;
  end: Date;
  iso: string;
  tourTitle: string;
}

/** One row of the "Dates & availability" section. */
interface AvailabilityRow {
  window: TourDepartureWindow;
  dates: string;
  guaranteed: boolean;
  note: string | undefined;
  places: PlacesLeftStatus;
  /** False for a full or closed departure: greyed out, with no Enquire. */
  bookable: boolean;
  placesLabel: string;
  enquireLabel: string;
  /** Short month of the start date for the row's calendar tile, e.g. "Feb". */
  tileMonth: string;
}

interface CalendarDay {
  date: Date;
  iso: string;
  label: string;
  isCurrentMonth: boolean;
  isTourPeriod: boolean;
  isStartDate: boolean;
  isSelected: boolean;
  isSelectable: boolean;
}

const FITNESS_LEVEL_KEYS: Readonly<Record<string, `tourDetail.${string}`>> = {
  Easy: 'tourDetail.fitnessEasy',
  Moderate: 'tourDetail.fitnessModerate',
};

@Component({
  selector: 'app-tour-detail',
  imports: [
    DatePipe,
    NgClass,
    NgTemplateOutlet,
    MatIconModule,
    RouterLink,
    FormStatus,
    PublicBreadcrumbs,
    TourWebHeroMobileSrcsetPipe,
    TourWebImagePipe,
    TourWebImageSrcsetPipe,
    TourWebThumbnailSrcsetPipe,
    TrustpilotReviews,
    TourMap,
  ],
  templateUrl: './tour-detail.html',
  styleUrls: [
    './tour-detail.scss',
    './tour-detail-dates.scss',
    './tour-detail-rows.scss',
    './tour-detail-extras.scss',
    './tour-detail-highlights.scss',
  ],
})
export class TourDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly analytics = inject(OmayaAnalytics);
  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly activeSite = inject(ActiveSite);
  protected readonly i18n = inject(OmayaI18n);
  // Trustpilot reviews belong to the Omaya brand, not Amelia.
  protected readonly isOmaya = computed(() => this.activeSite.site().id === 'omaya');

  protected scrollToBooking(): void {
    this.host.nativeElement
      .querySelector('.tour-detail__booking')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /**
   * The hero's "See dates & availability" link and the dates in the "Available dates" line.
   * They are real `#` links for keyboards and crawlers; here they open the Information tab if
   * another is showing, then scroll to the section, or to one departure's row and flash its tile.
   */
  protected scrollToAvailability(event: Event, iso?: string): void {
    event.preventDefault();

    const needsTab = this.activeTab() !== 'information';
    const scroll = () => {
      const target: HTMLElement | null = this.host.nativeElement.querySelector(
        iso ? `#departure-${iso}` : '#dates-availability',
      );
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      target?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

      if (iso && target) {
        clearTimeout(this.flashTimer);
        this.flashedDeparture.set(iso);
        this.flashTimer = setTimeout(() => this.flashedDeparture.set(null), 1200);
      }
    };

    if (needsTab) {
      this.activeTab.set('information');
      // Let the Information tab render before looking for the section in it.
      setTimeout(scroll);
    } else {
      scroll();
    }

    this.analytics.trackEvent('view_tour_section', {
      tour_slug: this.tour()?.slug ?? '(unknown)',
      section: 'dates_availability_jump',
    });
  }

  private readonly descriptionSegmentCache = new WeakMap<
    TourItineraryDay,
    readonly TourDescriptionSegment[]
  >();
  private readonly tourSlug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('tourSlug'))),
    { initialValue: this.route.snapshot.paramMap.get('tourSlug') },
  );

  protected readonly discoverToursEnabled = computed(() =>
    isSiteRouteEnabled(this.activeSite.site(), '/tours-list/'),
  );
  protected readonly discountCodeEnabled = computed(
    () => this.activeSite.site().features.showBookingDiscountCode,
  );
  // The breadcrumb trail runs through the destination page, so it only shows where that page exists.
  protected readonly destinationPageEnabled = computed(() => {
    const country = this.tour()?.destination.country;

    return (
      Boolean(country) &&
      isSiteRouteEnabled(this.activeSite.site(), '/destinations/' + country!.toLowerCase() + '/')
    );
  });
  protected readonly activeTab = signal<TourTab>('information');
  protected readonly activeGalleryIndex = signal<number | null>(null);
  private galleryTouchStartX = 0;
  protected readonly openFaqIndex = signal<number | null>(null);
  protected readonly isBookingCalendarOpen = signal(false);
  protected readonly selectedBookingDate = signal<string | null>(null);
  protected readonly bookingSubmitStatus = signal<'idle' | 'sending' | 'sent' | 'error'>('idle');
  protected readonly bookingSubmitMessage = signal('');
  protected readonly calendarMonth = signal(this.startOfMonth(new Date()));
  protected readonly calendarWeekdays = computed(() => this.i18n.weekdays());
  protected readonly todayIso = this.toIsoDate(new Date());
  protected readonly tour = computed(() =>
    findTourBySlug(this.tourSlug(), this.activeSite.site().id),
  );
  /**
   * `sizes` for the hero. The hero is a fixed 515px box with `object-fit: cover`, which scales the
   * image until its HEIGHT fills the box, so a wide photograph renders far wider than the screen —
   * 1,236px for a 2.4:1 image on a 375px phone. `sizes="100vw"` told the browser the opposite, so
   * it chose a candidate sized for the screen and cover stretched it by up to three times. The
   * width the image really renders at is the larger of the viewport and 515px times its aspect.
   * Keep 515 in step with `.tour-detail__hero` in the stylesheet.
   */
  protected readonly heroSizes = computed(() => {
    const image = this.tour()?.heroImage;
    const width = Number(image?.width);
    const height = Number(image?.height);

    if (!width || !height) {
      return '100vw';
    }

    return `max(100vw, ${Math.ceil((515 * width) / height)}px)`;
  });
  // Guides are articles, so a site only links the ones it publishes.
  protected readonly relatedGuides = computed(() =>
    (
      DESTINATION_CONTENT.find(
        (destination) => destination.name === this.tour()?.destination.country,
      )?.guides ?? []
    ).filter((guide) => isSiteRouteEnabled(this.activeSite.site(), '/' + guide.slug + '/')),
  );
  protected readonly tourDepartureWindows = computed<readonly TourDepartureWindow[]>(() => {
    const tour = this.tour();

    if (!tour) {
      return [];
    }

    return tour.departures
      .map((departure) => this.departureDate(departure))
      .sort()
      .map((departure) => {
        const start = this.parseIsoDate(departure);
        const end = this.addDays(start, tour.duration.days - 1);

        return {
          start,
          end,
          iso: departure,
          tourTitle: tour.title,
        };
      });
  });
  protected readonly calendarMonthLabel = computed(() =>
    this.calendarMonth().toLocaleDateString(this.dateLocale(), {
      month: 'long',
      year: 'numeric',
    }),
  );
  protected readonly calendarDays = computed<readonly CalendarDay[]>(() => {
    const month = this.calendarMonth();
    const firstDay = this.startOfMonth(month);
    const gridStart = this.addDays(firstDay, -this.weekdayOffset(firstDay));
    const selectedIso = this.selectedBookingDate();
    const today = this.parseIsoDate(this.todayIso);

    return Array.from({ length: 42 }, (_, index) => {
      const date = this.addDays(gridStart, index);
      const iso = this.toIsoDate(date);
      const matchingStart = this.tourDepartureWindows().find((window) => window.iso === iso);
      const isPast = date < today;
      const isTourPeriod = this.tourDepartureWindows().some(
        (window) => date >= window.start && date <= window.end,
      );
      const isCurrentMonth = date.getMonth() === month.getMonth();

      return {
        date,
        iso,
        label: matchingStart
          ? `${date.toLocaleDateString(this.dateLocale())}, ${
              isPast
                ? this.i18n.t('tourDetail.dayPastStartDate')
                : this.i18n.t('tourDetail.dayStartDate')
            } ${this.i18n.t('tourDetail.dayFor')} ${matchingStart.tourTitle}`
          : `${date.toLocaleDateString(this.dateLocale())}, ${
              isTourPeriod
                ? this.i18n.t('tourDetail.dayTourPeriod')
                : this.i18n.t('tourDetail.dayUnavailable')
            }`,
        isCurrentMonth,
        isTourPeriod,
        isStartDate: Boolean(matchingStart),
        isSelected: selectedIso === iso,
        isSelectable: Boolean(matchingStart) && !isPast,
      };
    });
  });
  /** No departures announced yet: the dates read "coming soon" and the form needs no date. */
  protected readonly datesPending = computed(() => this.tour()?.departures.length === 0);
  protected readonly selectedBookingDateLabel = computed(() => {
    if (this.datesPending()) {
      return this.i18n.t('tourDetail.comingSoon');
    }

    const selectedDate = this.selectedBookingDate();

    if (!selectedDate) {
      return this.i18n.t('tourDetail.selectStartDate');
    }

    return this.parseIsoDate(selectedDate).toLocaleDateString(this.dateLocale(), {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  });
  protected readonly activeGalleryImage = computed<TourImage | null>(() => {
    const tour = this.tour();
    const index = this.activeGalleryIndex();

    if (!tour || index === null) {
      return null;
    }

    return tour.gallery[index] ?? null;
  });
  protected readonly tourRoute = computed(() => findTourRoute(this.tour()?.slug));
  protected readonly siteLocale = computed(() => this.activeSite.site().locale);
  protected readonly tabs = computed<readonly TourTabDefinition[]>(() => {
    const tabs: TourTabDefinition[] = [
      { id: 'information', label: this.i18n.t('tourDetail.tabInformation'), icon: 'info' },
      { id: 'tour-plan', label: this.i18n.t('tourDetail.tabTourPlan'), icon: 'menu_book' },
    ];

    // Only tours whose stops have been plotted get a map.
    if (this.tourRoute()) {
      tabs.push({ id: 'map', label: this.i18n.t('tourDetail.tabMap'), icon: 'travel_explore' });
    }

    tabs.push({ id: 'gallery', label: this.i18n.t('tourDetail.tabGallery'), icon: 'photo_camera' });

    // Always available: every tour has at least the booking conditions entry, even when the
    // content team has not authored destination-specific questions yet.
    if (this.tour()) {
      tabs.push({ id: 'faq', label: this.i18n.t('tourDetail.tabFaq'), icon: 'help_outline' });
    }

    return tabs;
  });
  /**
   * FAQ state as computed signals rather than template methods.
   *
   * A template method runs on every change detection pass, and `tourFaqItems` builds a new array
   * each call — so `@for` would see a fresh reference every cycle. These recompute only when the
   * tour changes and hand back a stable reference.
   */
  protected readonly faqItems = computed<readonly TourFaqItem[]>(() => {
    const tour = this.tour();

    return tour ? tourFaqItems(tour, this.activeSite.site().id) : [];
  });
  protected readonly faqHeading = computed(() => {
    const tour = this.tour();

    return tour ? tourFaqHeading(tour) : '';
  });
  protected readonly faqIntro = computed(() => {
    const tour = this.tour();

    return tour ? tourFaqIntro(tour) : '';
  });
  /** Empty unless the tour has a guaranteed departure that is still in its departure list. */
  protected readonly guaranteedDeparture = computed(() => {
    const tour = this.tour();
    const departureDates = tour?.departures.map((departure) => this.departureDate(departure)) ?? [];
    const guaranteed = (tour?.guaranteedDepartures ?? []).filter((date) =>
      departureDates.includes(date),
    );

    return guaranteed.length ? 'Guaranteed departure' : '';
  });
  /**
   * Departure date to its labels, so the template does no work per row. Kept as separate items:
   * Omaya shows each as its own pill, Amelia joins them back into one bracketed note.
   */
  protected readonly departureNotes = computed<ReadonlyMap<string, readonly DepartureLabel[]>>(
    () => {
      const tour = this.tour();

      if (!tour) {
        return new Map();
      }

      return new Map(
        tour.departures
          .map((departure) => this.departureDate(departure))
          .map((date) => {
            const note = tour.departureNotes?.[date];
            const labels: DepartureLabel[] = [];

            if (note) {
              labels.push({ text: note, guaranteed: false });
            }

            if (tour.guaranteedDepartures?.includes(date)) {
              labels.push({ text: 'Guaranteed', guaranteed: true });
            }

            return [date, labels];
          }),
      );
    },
  );
  /**
   * The "Dates & availability" rows, on both sites: upcoming departures only, in date order, each
   * with the places left rather than the number booked.
   */
  protected readonly availabilityRows = computed<readonly AvailabilityRow[]>(() => {
    const tour = this.tour();

    if (!tour) {
      return [];
    }

    return this.tourDepartureWindows()
      .filter((window) => window.iso >= this.todayIso)
      .map((window) => {
        const dates = formatDateRange(window.start, window.end, this.dateLocale());
        const places = placesLeftStatus(tour.placesLeft?.[window.iso]);

        return {
          window,
          dates,
          guaranteed: Boolean(tour.guaranteedDepartures?.includes(window.iso)),
          note: tour.departureNotes?.[window.iso],
          places,
          bookable: isBookable(places),
          placesLabel: this.placesLeftLabel(places),
          enquireLabel: this.i18n.t('tourDetail.availabilityEnquireAria').replace('{dates}', dates),
          tileMonth: tileMonth(window.start, this.dateLocale()),
        };
      });
  });
  /** Departures that have a row, so the "Available dates" line links only to rows that exist. */
  protected readonly availabilityRowIsos = computed(
    () => new Set(this.availabilityRows().map((row) => row.window.iso)),
  );
  /** The departure whose tile briefly shows the calendar's selected gold after a jump to it. */
  protected readonly flashedDeparture = signal<string | null>(null);
  private flashTimer: ReturnType<typeof setTimeout> | undefined;
  protected readonly contentClasses = computed(() => ({
    'tour-detail__content--gallery': this.activeTab() === 'gallery',
  }));
  private trackedTourSlug: string | null = null;
  /**
   * Amelia's highlights are a swipe slider on phones (the stylesheet only turns it on there);
   * Omaya keeps its stacked layout.
   */
  protected readonly highlightsSlider = computed(() => !this.isOmaya());
  /** The highlight the slider is showing, from its scroll position. */
  protected readonly highlightIndex = signal(0);
  private readonly highlightsTrack = viewChild<ElementRef<HTMLElement>>('highlightsTrack');
  private highlightsSettle: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.highlightsSettle));

    // A new tour, or the slider coming back with the Information tab, starts at the first photo.
    effect(() => {
      this.tourSlug();
      const track = this.highlightsTrack()?.nativeElement;

      untracked(() => {
        this.highlightIndex.set(0);
        if (track) {
          track.scrollLeft = 0;
        }
      });
    });

    effect(() => {
      this.tourSlug();
      this.activeTab.set('information');
      this.activeGalleryIndex.set(null);
      this.openFaqIndex.set(null);
      this.isBookingCalendarOpen.set(false);
      this.selectedBookingDate.set(null);

      const firstDeparture = this.tourDepartureWindows().find(
        (departure) => departure.iso >= this.todayIso,
      );

      if (firstDeparture) {
        this.calendarMonth.set(this.startOfMonth(firstDeparture.start));
      } else {
        this.calendarMonth.set(this.startOfMonth(this.parseIsoDate(this.todayIso)));
      }
    });

    effect(() => {
      const tour = this.tour();

      if (!tour || this.trackedTourSlug === tour.slug) {
        return;
      }

      this.trackedTourSlug = tour.slug;
      this.analytics.trackEvent('view_item', {
        item_id: tour.slug,
        item_name: tour.title,
        item_category: tour.category,
        ...(tour.price && { price: tour.price.amount, currency: tour.price.currency }),
      });
    });
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeGallery();
    this.isBookingCalendarOpen.set(false);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as Element | null;

    if (
      !target ||
      this.host.nativeElement.querySelector('.tour-detail__date-field')?.contains(target)
    ) {
      return;
    }

    this.isBookingCalendarOpen.set(false);
  }

  @HostListener('document:keydown.arrowleft')
  onArrowLeft(): void {
    this.showPreviousGalleryImage();
  }

  @HostListener('document:keydown.arrowright')
  onArrowRight(): void {
    this.showNextGalleryImage();
  }

  protected setTab(tab: TourTab): void {
    this.activeTab.set(tab);
    this.analytics.trackEvent('view_tour_section', {
      tour_slug: this.tour()?.slug ?? '(unknown)',
      section: tab,
    });
  }

  protected openGallery(index: number): void {
    this.activeGalleryIndex.set(index);
    this.analytics.trackEvent('open_tour_gallery', {
      tour_slug: this.tour()?.slug ?? '(unknown)',
      image_index: index,
    });
  }

  protected trackTourCta(action: 'book_now' | 'discover_more'): void {
    const tour = this.tour();

    this.analytics.trackEvent('click_enquire', {
      action,
      tour_slug: tour?.slug ?? '(unknown)',
      tour_name: tour?.title ?? '(unknown)',
    });
  }

  protected closeGallery(): void {
    this.activeGalleryIndex.set(null);
  }

  protected toggleBookingCalendar(): void {
    this.isBookingCalendarOpen.update((isOpen) => !isOpen);
  }

  protected shiftCalendarMonth(direction: -1 | 1): void {
    const month = this.calendarMonth();

    this.calendarMonth.set(new Date(month.getFullYear(), month.getMonth() + direction, 1));
  }

  protected selectBookingDate(iso: string): void {
    if (!this.calendarDays().some((day) => day.iso === iso && day.isSelectable)) {
      return;
    }

    this.selectedBookingDate.set(iso);
    this.isBookingCalendarOpen.set(false);
  }

  /**
   * Keeps the counter and arrows in step with a swipe. Above phone width nothing scrolls.
   *
   * It waits for the scroll to settle: read mid-swipe, the position rounds back and forth around
   * the halfway point, and an arrow's smooth scroll passes the slide it started from, so the
   * counter flickered between numbers.
   */
  protected onHighlightsScroll(): void {
    clearTimeout(this.highlightsSettle);
    this.highlightsSettle = setTimeout(() => {
      const track = this.highlightsTrack()?.nativeElement;

      if (track && track.clientWidth > 0) {
        this.highlightIndex.set(Math.round(track.scrollLeft / track.clientWidth));
      }
    }, 120);
  }

  /** The arrows: one slide is the track's full width. */
  protected showHighlight(index: number): void {
    const track = this.highlightsTrack()?.nativeElement;

    if (!track) {
      return;
    }

    const last = track.children.length - 1;
    const target = Math.min(Math.max(index, 0), last);

    this.highlightIndex.set(target);
    track.scrollTo({ left: target * track.clientWidth, behavior: 'smooth' });
  }

  /** "01", "02" … for the slider counter. */
  protected highlightNumber(value: number): string {
    return String(value).padStart(2, '0');
  }

  /**
   * A row's Enquire: preselect that departure in the booking form and take the reader there.
   * Sets the signals directly rather than going through `selectBookingDate`, which only accepts
   * dates in the month the calendar is currently showing.
   */
  protected enquireAboutDeparture(window: TourDepartureWindow): void {
    this.calendarMonth.set(this.startOfMonth(window.start));
    this.selectedBookingDate.set(window.iso);
    this.isBookingCalendarOpen.set(false);
    this.scrollToBooking();
    (
      this.host.nativeElement.querySelector(
        '.tour-detail__booking input[name="name"]',
      ) as HTMLInputElement | null
    )?.focus({ preventScroll: true });
    this.analytics.trackEvent('click_enquire', {
      action: 'departure_row',
      tour_slug: this.tour()?.slug ?? '(unknown)',
      departure_date: window.iso,
    });
  }

  protected async submitBooking(event: Event): Promise<void> {
    event.preventDefault();

    const form = event.currentTarget as HTMLFormElement;

    if (!form.reportValidity()) {
      return;
    }

    const formData = new FormData(form);
    const email = String(formData.get('email') ?? '').trim();
    const confirmEmail = String(formData.get('confirmEmail') ?? '').trim();

    if (email.toLowerCase() !== confirmEmail.toLowerCase()) {
      this.bookingSubmitStatus.set('error');
      this.bookingSubmitMessage.set(this.i18n.t('tourDetail.bookingEmailMismatch'));
      return;
    }

    const tour = this.tour();
    const selectedDate = String(formData.get('date') ?? '').trim();
    const tickets = String(formData.get('tickets') ?? '').trim();
    const discountCode = String(formData.get('discountCode') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    // Departures can carry an age group, so compare their dates rather than the entries themselves.
    const isScheduledDeparture = Boolean(
      tour?.departures.some((departure) => this.departureDate(departure) === selectedDate),
    );

    // A tour with no dates announced yet still takes enquiries, without a date.
    if (!this.datesPending() && (!isScheduledDeparture || selectedDate < this.todayIso)) {
      this.bookingSubmitStatus.set('error');
      this.bookingSubmitMessage.set(this.i18n.t('tourDetail.bookingDateRequired'));
      return;
    }

    this.bookingSubmitStatus.set('sending');
    this.bookingSubmitMessage.set('');

    const result = await submitPublicForm({
      formType: 'enquire-now',
      fields: {
        name: String(formData.get('name') ?? '').trim(),
        email,
        phone: String(formData.get('phone') ?? '').trim(),
        countryCode: '',
        preferredContactMethod: 'Email me',
        travelDate: selectedDate,
        additionalInformation: [
          tour ? `Tour: ${tour.title}` : '',
          tour ? `Tour slug: ${tour.slug}` : '',
          selectedDate ? `Selected date: ${selectedDate}` : '',
          tickets ? `Number of people: ${tickets}` : '',
          discountCode ? `Discount code: ${discountCode}` : '',
          message ? `Message: ${message}` : '',
        ]
          .filter(Boolean)
          .join('\n'),
      },
    });

    if (result.ok) {
      form.reset();
      this.selectedBookingDate.set(null);
      this.bookingSubmitStatus.set('sent');
      this.bookingSubmitMessage.set(this.i18n.t('tourDetail.bookingSuccess'));
      this.analytics.trackEvent('generate_lead', {
        form_type: 'tour-booking',
        tour_slug: tour?.slug ?? '(unknown)',
      });
      return;
    }

    this.bookingSubmitStatus.set('error');
    this.bookingSubmitMessage.set(result.message ?? this.i18n.t('tourDetail.bookingError'));
  }

  protected showPreviousGalleryImage(): void {
    this.updateGalleryIndex(-1);
  }

  protected showNextGalleryImage(): void {
    this.updateGalleryIndex(1);
  }

  protected onGalleryTouchStart(event: TouchEvent): void {
    this.galleryTouchStartX = event.touches[0]?.clientX ?? 0;
  }

  protected onGalleryTouchEnd(event: TouchEvent): void {
    const touchEndX = event.changedTouches[0]?.clientX ?? this.galleryTouchStartX;
    const deltaX = touchEndX - this.galleryTouchStartX;

    if (Math.abs(deltaX) < 40) {
      return;
    }

    this.updateGalleryIndex(deltaX > 0 ? -1 : 1);
  }

  protected priceLabel(tour: TourDetailContent): string {
    return tour.price
      ? `${tour.price.currency}${tour.price.amount}`
      : this.i18n.t('tourDetail.comingSoon');
  }

  protected priceUnitLabel(tour: TourDetailContent): string {
    return tour.price ? `${this.i18n.t('tourDetail.priceUnitPrefix')} ${tour.price.unit}` : '';
  }

  protected durationLabel(tour: TourDetailContent): string {
    return `${tour.duration.days} ${this.i18n.t('tourDetail.durationDays')} ${tour.duration.nights} ${this.i18n.t('tourDetail.durationNights')}`;
  }

  protected groupSizeLabel(tour: TourDetailContent): string {
    return tour.groupSize
      ? `${tour.groupSize.min} - ${tour.groupSize.max} ${this.i18n.t('tourDetail.people')}`
      : '';
  }

  // Tours are authored with an English fitness rating; the dictionary holds the reading for each
  // one, so the Bulgarian site shows "Ð¤Ð¸Ð·Ð¸Ñ‡ÐµÑÐºÐ° Ð½Ð°Ñ‚Ð¾Ð²Ð°Ñ€ÐµÐ½Ð¾ÑÑ‚: Ð›ÐµÐºÐ°".
  protected fitnessLevelLabel(tour: TourDetailContent): string {
    if (!tour.fitnessLevel) {
      return '';
    }

    const key = FITNESS_LEVEL_KEYS[tour.fitnessLevel];

    return key ? this.i18n.t(key) : tour.fitnessLevel;
  }

  protected departureReturnLabel(tour: TourDetailContent): string {
    if (!tour.departureReturn) {
      return '';
    }

    return tour.departureReturn.departure === tour.departureReturn.return
      ? tour.departureReturn.departure
      : `${tour.departureReturn.departure}/${tour.departureReturn.return}`;
  }

  protected mealsLabel(day: TourItineraryDay): string {
    return day.meals.join(', ');
  }

  protected highlightsHeading(tour: TourDetailContent): string {
    return tour.slug === 'bulgaria-beyond-the-ordinary'
      ? this.i18n.t('tourDetail.highlightsTitleBulgaria')
      : this.i18n.t('tourDetail.highlightsTitle');
  }

  private placesLeftLabel(places: PlacesLeftStatus): string {
    switch (places.kind) {
      case 'full':
        return this.i18n.t('tourDetail.availabilityFull');
      case 'closed':
        return this.i18n.t('tourDetail.availabilityClosed');
      case 'one':
        return this.i18n.t('tourDetail.availabilityPlacesOne');
      case 'few':
        return this.i18n.t('tourDetail.availabilityPlacesFew').replace('{n}', String(places.count));
      case 'count':
        return this.i18n.t('tourDetail.availabilityPlacesCount').replace('{n}', places.count);
      default:
        return this.i18n.t('tourDetail.availabilityPlacesMany');
    }
  }

  private dateLocale(): string {
    return this.activeSite.site().locale === 'bg' ? 'bg-BG' : 'en-GB';
  }

  protected highlightTitleText(highlight: TourHighlight): string {
    return `${highlight.title.text}${highlight.title.linkText}`;
  }

  protected isLinkedParagraph(
    paragraph: TourIntroductionParagraph,
  ): paragraph is Exclude<TourIntroductionParagraph, string> {
    return typeof paragraph !== 'string';
  }

  protected introductionTrackText(paragraph: TourIntroductionParagraph): string {
    return typeof paragraph === 'string'
      ? paragraph
      : `${paragraph.text}${paragraph.linkText}${paragraph.trailingText}`;
  }

  /** Itinerary prose split into plain and highlighted runs, cached per day. */
  protected descriptionSegments(day: TourItineraryDay): readonly TourDescriptionSegment[] {
    const cached = this.descriptionSegmentCache.get(day);
    if (cached) {
      return cached;
    }

    const segments = splitHighlightedDescription(day.description, day.descriptionHighlights);
    this.descriptionSegmentCache.set(day, segments);
    return segments;
  }

  protected departureDate(departure: TourDeparture): string {
    return typeof departure === 'string' ? departure : departure.date;
  }

  protected departureAgeGroupLabel(departure: TourDeparture): string | undefined {
    return typeof departure === 'string' ? undefined : departure.ageGroupLabel;
  }

  /** Amelia's bracketed note: the labels joined back into one string, as before the pills. */
  protected joinDepartureLabels(labels: readonly DepartureLabel[]): string {
    return labels.map((label) => label.text).join(' · ');
  }

  protected isExternalLink(link: string): boolean {
    return /^https?:\/\//.test(link);
  }

  protected readonly faqTextSegments = faqTextSegments;

  protected faqAnswerId(item: TourFaqItem, index: number): string {
    return `${item.question.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${index}`;
  }

  protected toggleFaq(index: number, event: Event): void {
    const details = event.currentTarget as HTMLDetailsElement;

    this.openFaqIndex.set(
      details.open ? index : this.openFaqIndex() === index ? null : this.openFaqIndex(),
    );
  }

  private updateGalleryIndex(direction: -1 | 1): void {
    const galleryLength = this.tour()?.gallery.length ?? 0;

    if (this.activeGalleryIndex() === null || galleryLength === 0) {
      return;
    }

    this.activeGalleryIndex.update((index) =>
      index === null ? index : (index + direction + galleryLength) % galleryLength,
    );
  }

  private parseIsoDate(iso: string): Date {
    const [year = 1970, month = 1, day = 1] = iso.split('-').map(Number);

    return new Date(year, month - 1, day);
  }

  private toIsoDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  }

  private startOfMonth(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  }

  private addDays(date: Date, days: number): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  }

  private weekdayOffset(date: Date): number {
    return (date.getDay() + 6) % 7;
  }
}
