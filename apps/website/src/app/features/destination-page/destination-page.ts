import { DatePipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ActiveSite } from '../../../sites/active-site';
import { SiteLocale } from '../../../sites/site.types';
import { destinationsForSite } from '../../shared/content/destination-content';
import { PublicBreadcrumbs, PublicBreadcrumb } from '../../shared/breadcrumbs/public-breadcrumbs';
import {
  TourDeparture,
  TourDetailContent,
  TourImage,
  tourDepartureDate,
} from '../../shared/content/tour-content';
import { TourWebImageSrcsetPipe } from '../../shared/content/tour-web-image.pipe';
import { TrustpilotReviews } from '../../shared/reviews/trustpilot-reviews';

// A tour card puts the photograph in a grid column beside the text, and the row is as tall as the
// text makes it — 555 to 642px measured across every destination. `object-fit: cover` then fills
// that height, which means height, not the column's width, is what decides how many pixels the
// photograph needs. `sizes` can only state a width, so it has to state the width that covering
// that height takes: the photograph's own ratio times the row height. Asking for the column width
// instead is what shipped a 800x333 candidate into a 614px slot.
//
// 640 is also the largest value that still resolves to the 960w candidate for a 3/2 source, so
// the taller photographs stay on a smaller file rather than jumping a step for a few pixels.
const TALLEST_CARD_PX = 640;
// Under the 760px breakpoint the card stacks and the slot becomes a 3/2 box the width of the body.
const PHONE_BREAKPOINT_PX = 760;
const PHONE_SLOT_RATIO = 3 / 2;
// Only reached if a height is ever authored as a string; the widest hero we ship is 2.55.
const WIDEST_HERO_RATIO = 2.6;

interface DestinationPageText {
  home: string;
  destinations: string;
  heroTitle: (name: string) => string;
  hubTitle: string;
  hubTheme: string;
  exploreWith: (name: string) => string;
  chooseTitle: string;
  chooseCopy: string;
  viewTours: (name: string) => string;
  askTeam: string;
  askTeamLink: string;
  ourTours: (name: string) => string;
  pricesNote: string;
  duration: string;
  durationValue: (days: number, nights: number) => string;
  groupSize: string;
  groupSizeValue: (min: number, max: number) => string;
  startsIn: string;
  endsIn: string;
  departures: string;
  departureDateFormat: string;
  noDepartures: string;
  viewItinerary: string;
  planningTitle: string;
  planning: readonly { title: string; copy: string }[];
  contactLabel: string;
  /** Trustpilot reviews are Omaya's and in English. */
  showReviews: boolean;
  readMore: (name: string) => string;
  otherTitle: string;
  otherAria: string;
  hubIntroTitle: string;
  hubIntroCopy: string;
  exploreTours: (count: number) => string;
  hubOtherTitle: string;
  hubOtherCopy: string;
  hubOtherLabel: string;
  hubOtherLink: string;
}

// One codebase serves both brands, so the page's own words follow the site's locale. The English
// set is Omaya's existing page copy, word for word.
const DESTINATION_PAGE_TEXT: Record<SiteLocale, DestinationPageText> = {
  en: {
    home: 'Home',
    destinations: 'Destinations',
    heroTitle: (name) => `${name} Tours & Holidays`,
    hubTitle: 'Find your next destination',
    hubTheme: 'Small group journeys',
    exploreWith: (name) => `Explore ${name} with Omaya`,
    chooseTitle: 'Choose your journey',
    chooseCopy:
      'Each journey has its own pace, group and dates — find the one that feels like yours.',
    viewTours: (name) => `View ${name} tours`,
    askTeam: 'Ask the Omaya team',
    askTeamLink: '/enquire-now/',
    ourTours: (name) => `Our ${name} tours`,
    pricesNote:
      'Prices are per person in the currency shown. Departure dates are scheduled; please enquire to confirm places and room arrangements.',
    duration: 'Duration',
    durationValue: (days, nights) => `${days} days / ${nights} nights`,
    groupSize: 'Group size',
    groupSizeValue: (min, max) => `${min}–${max} travellers`,
    startsIn: 'Starts in',
    endsIn: 'Ends in',
    departures: 'Scheduled departures',
    departureDateFormat: 'd MMM y',
    noDepartures: 'Contact us for dates.',
    viewItinerary: 'View itinerary & details',
    planningTitle: 'Before you choose your departure',
    planning: [
      {
        title: 'Read the day-by-day itinerary',
        copy: 'Each tour page sets out the route, accommodation, meals and activities so you can decide whether the journey fits your travel style.',
      },
      {
        title: 'Check what is included',
        copy: 'Read the included and excluded services for your chosen trip. Ask us about arrival arrangements, room sharing and any private-room supplement before booking.',
      },
      {
        title: 'Talk to the team',
        copy: 'Tell us your preferred dates and who is travelling. We can help you compare the options and confirm the current arrangements.',
      },
    ],
    contactLabel: 'Contact Omaya Travel',
    showReviews: true,
    readMore: (name) => `Read more about ${name}`,
    otherTitle: 'Where else will you go?',
    otherAria: 'Explore other destinations',
    hubIntroTitle: 'Pick your kind of journey',
    hubIntroCopy:
      'Explore the destinations behind our small group tours and find the journey that suits you.',
    exploreTours: (count) => `Explore ${count} tour${count === 1 ? '' : 's'} →`,
    hubOtherTitle: 'Have a different journey in mind?',
    hubOtherCopy: 'Tell us about your dates, interests and who you are travelling with.',
    hubOtherLabel: 'Explore private tours',
    hubOtherLink: '/private-tours-your-trip-your-rules/',
  },
  bg: {
    home: 'Начало',
    destinations: 'Дестинации',
    heroTitle: (name) => `Пътувания до ${name}`,
    hubTitle: 'Намери следващата си дестинация',
    hubTheme: 'Пътувания в малки групи от жени',
    exploreWith: (name) => `Открий ${name} с Amelia`,
    chooseTitle: 'Избери своето пътуване',
    chooseCopy:
      'Всяко пътуване има свое темпо, група и дати – намери това, което усещаш като свое.',
    viewTours: (name) => `Виж пътуванията до ${name}`,
    askTeam: 'Попитай екипа на Amelia',
    askTeamLink: '/contact/',
    ourTours: (name) => `Нашите пътувания до ${name}`,
    pricesNote:
      'Разгледай всички предстоящи дати, маршрути и цени. Цените са посочени на човек, а в информацията за всяко пътуване можеш да видиш и колко свободни места остават.',
    duration: 'Продължителност',
    durationValue: (days, nights) => `${days} дни / ${nights} нощувки`,
    groupSize: 'Група',
    groupSizeValue: (min, max) => `${min}–${max} жени`,
    startsIn: 'Начало',
    endsIn: 'Край',
    departures: 'Дати на заминаване',
    departureDateFormat: 'd MMMM y',
    noDepartures: 'Пиши ни за дати.',
    viewItinerary: 'Виж програмата и подробностите',
    planningTitle: 'Преди да избереш дата',
    planning: [
      {
        title: 'Прочети програмата ден по ден',
        copy: 'Страницата на всяко пътуване описва маршрута, настаняването, храненията и преживяванията, за да прецениш дали то е за теб.',
      },
      {
        title: 'Виж какво е включено',
        copy: 'Преди да резервираш, разгледай какво е включено в цената и какво се заплаща допълнително. Ако имаш въпроси за пристигането, настаняването с друга участничка или доплащането за самостоятелна стая, пиши ни.',
      },
      {
        title: 'Поговори с нас',
        copy: 'Кажи ни кои дати предпочиташ и с кого пътуваш. Ще ти помогнем да сравниш пътуванията и да потвърдим подробностите.',
      },
    ],
    contactLabel: 'Свържи се с Amelia Travel',
    showReviews: false,
    readMore: (name) => `Прочети още за ${name}`,
    otherTitle: 'Къде още ще пътуваш?',
    otherAria: 'Разгледай други дестинации',
    hubIntroTitle: 'Избери своето пътуване',
    hubIntroCopy:
      'Разгледай дестинациите на нашите пътувания в малки групи от жени и намери това, което е за теб.',
    exploreTours: (count) => `Разгледай ${count} ${count === 1 ? 'пътуване' : 'пътувания'} →`,
    hubOtherTitle: 'Мечтаеш за друго пътуване?',
    hubOtherCopy: 'Разкажи ни за датите, интересите си и с кого пътуваш.',
    hubOtherLabel: 'Свържи се с нас',
    hubOtherLink: '/contact/',
  },
};

@Component({
  selector: 'app-destination-page',
  imports: [DatePipe, RouterLink, PublicBreadcrumbs, TourWebImageSrcsetPipe, TrustpilotReviews],
  templateUrl: './destination-page.html',
  styleUrl: './destination-page.scss',
})
export class DestinationPage {
  private readonly route = inject(ActivatedRoute);
  private readonly params = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  private readonly site = inject(ActiveSite).site;
  protected readonly destinations = computed(() => destinationsForSite(this.site().id));
  protected readonly text = computed(() => DESTINATION_PAGE_TEXT[this.site().locale]);
  protected readonly departureDate = tourDepartureDate;
  /** Amelia's departures carry an age-group label; Omaya's notes are keyed by date. */
  protected departureNote(tour: TourDetailContent, departure: TourDeparture): string | undefined {
    const ageGroup = typeof departure === 'string' ? undefined : departure.ageGroupLabel;
    return ageGroup ?? tour.departureNotes?.[tourDepartureDate(departure)];
  }
  protected readonly destination = computed(() =>
    this.destinations().find((item) => item.slug === this.params().get('destinationSlug')),
  );
  protected readonly otherDestinations = computed(() =>
    this.destinations().filter((item) => item.slug !== this.destination()?.slug),
  );
  protected readonly hero = computed(
    () => this.destination()?.heroImage ?? this.destinations()[0].heroImage,
  );
  protected cardSizes(image: TourImage): string {
    const height = typeof image.height === 'number' ? image.height : 0;
    const ratio = height > 0 ? image.width / height : WIDEST_HERO_RATIO;
    const phone = Math.ceil((ratio / PHONE_SLOT_RATIO) * 100);
    const card = Math.ceil(ratio * TALLEST_CARD_PX);
    return `(max-width: ${PHONE_BREAKPOINT_PX}px) ${phone}vw, ${card}px`;
  }
  protected readonly breadcrumbs = computed((): readonly PublicBreadcrumb[] => {
    const destination = this.destination();
    const text = this.text();
    return [
      { label: text.home, path: '/' },
      { label: text.destinations, path: '/destinations/' },
      ...(destination ? [{ label: destination.name }] : []),
    ];
  });
}
