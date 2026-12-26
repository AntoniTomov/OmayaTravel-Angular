export interface TourImage {
  src: string;
  alt: string;
  width: number;
  height: number | string;
  source?: string;
  /** Which part of a hero stays in view when a wide screen crops it, when the centre is wrong. */
  objectPosition?: string;
}

export interface TourLinkedTitle {
  text: string;
  linkText: string;
  link: string;
}

export interface TourLinkedParagraph {
  text: string;
  linkText: string;
  link: string;
  trailingText: string;
}

export type TourIntroductionParagraph = string | TourLinkedParagraph;

export interface TourDepartureWithAgeGroup {
  date: string;
  ageGroupLabel: string;
}

export type TourDeparture = string | TourDepartureWithAgeGroup;

/** The ISO start date of a departure, whether or not it carries an age group. */
export function tourDepartureDate(departure: TourDeparture): string {
  return typeof departure === 'string' ? departure : departure.date;
}

export interface TourHighlight {
  /** Shown in bold before the title text, e.g. the place a highlight is about. */
  lead?: string;
  title: TourLinkedTitle;
  image: TourImage;
  icon?: string;
}

/**
 * A phrase inside an itinerary description that is set apart from the prose, and
 * optionally points at an external reference for it.
 */
export interface TourDescriptionHighlight {
  /** Verbatim phrase from the description; marked up on its first occurrence. */
  term: string;
  /** External reference the phrase links to, when there is one worth citing. */
  href?: string;
}

/** An optional, separately paid activity offered on an itinerary day. */
export interface TourItineraryExtra {
  /** When it happens and that it is optional, e.g. "Следобед (по желание)". */
  label: string;
  title: string;
  /** The price, when there is one, shown after the title, e.g. "35 EUR". */
  price?: string;
  description?: string;
  /** Packages to choose between, each with its own price, shown as a list. */
  options?: readonly string[];
}

export interface TourItineraryDay {
  day: number;
  title: string;
  description: string;
  descriptionHighlights?: readonly TourDescriptionHighlight[];
  /** Optional activities shown under the day's description. */
  extras?: readonly TourItineraryExtra[];
  /** Paragraphs shown after the extras, for a day that carries on once the activity ends. */
  afterExtras?: readonly string[];
  accommodation: string | null;
  meals: readonly string[];
}

export interface TourFaqItem {
  question: string;
  answer: readonly string[];
  /** Rendered as a list after the paragraphs, for answers that are a packing list or similar. */
  bullets?: readonly string[];
  /** Paragraphs rendered after the list, for answers that carry on once the list ends. */
  afterBullets?: readonly string[];
}

export interface TourDetailContent {
  id: string;
  slug: string;
  title: string;
  destination: {
    country: string;
    region: string;
    startLocation: string;
    endLocation: string;
  };
  category: string;
  /** Left out until it is confirmed; the page then shows no fitness level. */
  fitnessLevel?: 'Easy' | 'Moderate';
  /** Shown in brackets after the fitness level, e.g. that the route runs at high altitude. */
  fitnessLevelNote?: string;
  duration: {
    days: number;
    nights: number;
  };
  /** Null until the price is announced; the page then reads "coming soon". */
  price: {
    amount: number;
    currency: string;
    unit: string;
  } | null;
  /** Left out until it is confirmed; the page then shows no group size. */
  groupSize?: {
    min: number;
    max: number;
  };
  /** Empty until the dates are announced; the page then reads "coming soon". */
  departures: readonly TourDeparture[];
  departuresNote?: string;
  departureNotes?: Readonly<Record<string, string>>;
  /**
   * Departures confirmed to run regardless of how many people book, as ISO dates matching
   * `departures`. A guaranteed departure is the single strongest reassurance for someone booking
   * flights around a trip, so it is surfaced next to the date rather than buried in terms.
   *
   * Note this is not the same as availability — it says the trip runs, not that places remain.
   */
  guaranteedDepartures?: readonly string[];
  /**
   * Places left per departure (ISO date -> value), shown in "Dates & availability".
   * Store only what is displayed, never the number of bookings: this file ships in
   * the public JavaScript, so anyone can read it. Not listed = "5+ places left".
   *
   * Paid deposits 0-7: no key. 8 / 9 / 10 / 11: 4 / 3 / 2 / 1. 12: 'full'.
   * 'closed' stops bookings for a date that is not full; it reads "Closed for bookings".
   *
   * A larger count (from 5) or one ending in a plus ('8+') is shown as it is, "10 places left",
   * for a tour that publishes its own numbers instead of the 5+ default.
   */
  placesLeft?: Readonly<Record<string, number | `${number}+` | 'full' | 'closed'>>;
  heroImage: TourImage;
  /** Photo for tour cards on destination pages, when the wide hero crops badly into a card. */
  cardImage?: TourImage;
  introduction: readonly TourIntroductionParagraph[];
  highlights: readonly TourHighlight[];
  included: readonly string[];
  notIncluded: readonly string[];
  itinerary: readonly TourItineraryDay[];
  gallery: readonly TourImage[];
  gallerySubtitle?: string;
  faq?: {
    heading: string;
    intro: string;
    items: readonly TourFaqItem[];
  };
  enquiry: {
    enabled: boolean;
    cta: string;
  };
  seo: {
    title: string;
    description: string;
  };
  source: {
    legacyUrl: string;
  };
  departureReturn?: DepartureReturn;
}

export interface DepartureReturn {
  departure: string;
  return: string;
}

const ALGERIA_ASSET_BASE = '/assets/images/destinations/Algiria';
const BULGARIA_ASSET_BASE = '/assets/images/destinations/Bulgaria';
const BULGARIA_WOMEN_ASSET_BASE = '/assets/images/women-tours/beautiful-bulgaria-women';
const KYRGYZSTAN_ASSET_BASE = '/assets/images/destinations/Kyrgystan';
const KYRGYZSTAN_WOMEN_ASSET_BASE = '/assets/images/women-tours/Kyrgystan-women';
const MOROCCO_ASSET_BASE = '/assets/images/destinations/Marocco';
const AMELIA_MOROCCO_ASSET_BASE = '/assets/images/amelia/tours/morocco';
const INDIA_ASSET_BASE = '/assets/images/destinations/India';
const AMELIA_INDIA_ASSET_BASE = '/assets/images/amelia/tours/india';
const AMELIA_SAUDI_ARABIA_ASSET_BASE = '/assets/images/amelia/tours/saudi-arabia';
const AMELIA_ARMENIA_ASSET_BASE = '/assets/images/amelia/tours/armenia';
const AMELIA_PERU_ASSET_BASE = '/assets/images/amelia/tours/peru';
const AMELIA_ISTANBUL_ASSET_BASE = '/assets/images/amelia/tours/istanbul';
const AMELIA_MOZAMBIQUE_ASSET_BASE = '/assets/images/amelia/tours/mozambique';
const AMELIA_UZBEKISTAN_ASSET_BASE = '/assets/images/amelia/tours/uzbekistan';
const AMELIA_JAPAN_ASSET_BASE = '/assets/images/amelia/tours/japan';
const MOROCCO_SOLO_ASSET_BASE = '/assets/images/solo-travellers/Morocco';
const MOROCCO_WOMEN_ASSET_BASE = '/assets/images/women-tours/Morocco';
const MOROCCO_WOMEN_ONLY_TOUR_SLUG = 'tour-item-morocco-women-only-tour';
const MOROCCO_SOLO_TRAVELLERS_TOUR_SLUG = 'tour-item-morocco-solo-travellers-tour';

// The Omaya women-only India tour shares its photography with Amelia's India tour.
function indiaWomenHighlightImage(index: 1 | 2 | 3 | 4 | 5, alt: string): TourImage {
  return {
    src: `${AMELIA_INDIA_ASSET_BASE}/highlights/india-highlight-${index}.webp`,
    alt,
    width: 150,
    height: 150,
  };
}

const INDIA_WOMEN_GALLERY: readonly TourImage[] = (
  [
    ['08_taj_mahal_domes', 'The domes of the Taj Mahal, Agra', 800, 1100],
    ['04_india_gate', 'India Gate, New Delhi', 800, 1100],
    ['07_qutub_minar', 'Qutub Minar, New Delhi', 800, 1100],
    ['02_rickshaws_sunset', 'Rickshaws at sunset in India', 800, 1100],
    ['05_hawa_mahal_horses', 'Hawa Mahal, the Palace of Winds, Jaipur', 1600, 1067],
    ['11_block_printing_woman', 'Block printing with a local woman in Bagru', 800, 1100],
    ['06_stepwell', 'A stepwell in Rajasthan', 1600, 1067],
    ['03_henna_hand', 'Henna on a hand', 800, 1100],
    ['01_jahangiri_arch_interior', 'An arch in Jahangiri Mahal, Agra Fort', 800, 1100],
    ['10_jahangiri_mahal_fort', 'Jahangiri Mahal, Agra Fort', 1600, 901],
    ['09_varanasi_ghats', 'The ghats of Varanasi on the Ganga', 1600, 1067],
  ] as const
)
  .map(([file, alt, width, height]): TourImage => ({
    src: `${AMELIA_INDIA_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width,
    height,
  }))
  .concat({
    src: '/assets/images/women-tours/India/india-ganges-1600x1067.webp',
    alt: 'Women in saris praying in the Ganga at sunset',
    width: 1600,
    height: 1067,
  });

const NAMIBIA_WOMEN_ASSET_BASE = '/assets/images/women-tours/Namibia';

function namibiaWomenHighlightImage(file: string, alt: string): TourImage {
  return {
    src: `${NAMIBIA_WOMEN_ASSET_BASE}/${file}_150.webp`,
    alt,
    width: 150,
    height: 150,
  };
}

// In route order, Cape Town to Etosha.
const NAMIBIA_WOMEN_GALLERY: readonly TourImage[] = (
  [
    ['Cape_town', 'Cape Town, South Africa', 1717, 2576],
    ['Cederberg', 'The Cederberg mountains, Western Cape', 2576, 1717],
    ['Fish_River_Canyon2', 'The Fish River Canyon', 1717, 2576],
    ['Quiver_Tree_Forest', 'The Quiver Tree Forest near Keetmanshoop', 1717, 2576],
    ['Dune_45', 'Dune 45 in the Namib', 2576, 1718],
    ['Deadvlei', 'The dead acacia trees of Deadvlei', 2576, 1717],
    ['Sesriem_Canyon', 'Sesriem Canyon', 1940, 2576],
    ['Namib_desert', 'The Namib desert', 2576, 1717],
    ['Tropic_of_Capricorn', 'The Tropic of Capricorn sign', 2576, 1932],
    ['Swakopmund', 'Swakopmund on the Atlantic coast', 2576, 1997],
    ['Spitzkoppe', 'The granite peaks of Spitzkoppe', 2576, 1932],
    ['Spitzkoppe2', 'Spitzkoppe', 1717, 2576],
    ['Erongo_mountains', 'The Erongo Mountains', 2576, 1717],
    ['Etosha', 'Wildlife in Etosha National Park', 2576, 1450],
    ['Etosha2', 'Etosha National Park', 2576, 1506],
  ] as const
).map(([file, alt, width, height]): TourImage => ({
  src: `${NAMIBIA_WOMEN_ASSET_BASE}/${file}.webp`,
  alt,
  width,
  height,
}));

const CLASSIC_TOUR_FAQ_HEADING = 'Your Journey, Simplified.';
const CLASSIC_TOUR_FAQ_INTRO =
  'Got questions about your upcoming adventure? Our FAQ section covers the essentials: visa requirements, accommodation, health, safety, packing advice and cultural tips. Find the quick answers you need to get your bags packed and your itinerary set.';

/** The classic-tour explainer every classic tour's FAQ opens with, naming the tour's country. */
function classicToursFaqItem(country: string): TourFaqItem {
  return {
    question: 'What are classic tours, and what other tour types does Omaya offer?',
    answer: [
      "Our classic tours are open to everyone - solo travellers, couples, friends and families travelling together. They're the ideal choice if you want to share the experience with a mixed group of like-minded people from all walks of life, guided by our expert local teams at a pace that works for all.",
      `Alongside our classic tours, we also offer two specialist formats. Our solo traveller tours are designed specifically for those exploring on their own — with small groups, a carefully considered pace, and a natural setting for meeting fellow independent travellers. Our women-only tours create a warm, supportive environment for women who want to experience ${country} with the freedom and confidence that comes from travelling in an all-female group.`,
      'Not sure which is right for you? Our team is happy to talk it through and help you find the best fit.',
    ],
  };
}

export const ALGERIA_DESERT_EXPEDITION_TADRART_ROUGE: TourDetailContent = {
  id: 'algeria-desert-expedition-tadrart-rouge',
  slug: 'algeria-desert-expedition-tadrart-rouge',
  title: 'Algeria Desert Expedition (Tadrart Rouge)',
  destination: {
    country: 'Algeria',
    region: 'Tadrart Rouge',
    startLocation: 'Algiers',
    endLocation: 'Algiers',
  },
  category: 'Classic Tours',
  fitnessLevel: 'Easy',
  duration: {
    days: 9,
    nights: 8,
  },
  price: {
    amount: 1450,
    currency: 'EUR',
    unit: 'person',
  },
  groupSize: {
    min: 6,
    max: 12,
  },
  departures: ['2027-02-24', '2027-10-28'],
  departureNotes: { '2027-02-24': 'All ages' },
  guaranteedDepartures: ['2027-02-24'],
  placesLeft: { '2027-02-24': 'closed' },
  heroImage: {
    src: `${ALGERIA_ASSET_BASE}/gallery/gallery-image-5.webp`,
    source:
      'https://omayatravel.com/wp-content/uploads/2026/05/Algeria-Desert-Expedition-Omaya-Travel.webp',
    alt: 'Rock formations and dunes in Tadrart Rouge, Algeria',
    width: 1600,
    height: 667,
  },
  introduction: [
    'Join us on an expedition to one of the Sahara’s most dramatic corners – sleeping in the dunes, walking among Neolithic rock art, and sharing tea with Tuareg nomads who have called this wilderness home for generations. The Tadrart is a landscape of extremes: towering red dunes that glow ember-red at sunrise, vast black sand plains, and canyon walls etched with paintings made long before recorded history. Out here, the silence is broken only by the wind – and at night, a sky so dense with stars it feels close enough to touch. This is the Sahara as it has always been, and rarely is seen.',
  ],
  highlights: [
    {
      title: { text: 'Camp beneath Saharan stars', linkText: '', link: '' },
      image: {
        src: `${ALGERIA_ASSET_BASE}/thumbnails/algeria-thumbnail-01.webp`,
        source: 'https://omayatravel.com/wp-content/uploads/2026/05/Algeria-Desert-Camping.webp',
        alt: 'Desert camping in Algeria',
        width: 150,
        height: 150,
      },
    },
    {
      title: { text: 'Marvel at towering Saharan dunes', linkText: '', link: '' },
      image: {
        src: `${ALGERIA_ASSET_BASE}/thumbnails/algeria-thumbnail-02.webp`,
        source: 'https://omayatravel.com/wp-content/uploads/2026/05/Algeria-Desert-trip.webp',
        alt: 'Towering dunes and rock formations in Sahara',
        width: 150,
        height: 150,
      },
    },
    {
      title: { text: 'Discover 8,000-year-old cave art', linkText: '', link: '' },
      image: {
        src: `${ALGERIA_ASSET_BASE}/thumbnails/algeria-thumbnail-03.webp`,
        source:
          'https://omayatravel.com/wp-content/uploads/2026/05/Algeria-Desert-Tadrart-Highlights.webp',
        alt: 'Ancient rock art in Tadrart Rouge',
        width: 150,
        height: 150,
      },
    },
    {
      title: { text: 'Explore ancient rock formations', linkText: '', link: '' },
      image: {
        src: `${ALGERIA_ASSET_BASE}/thumbnails/algeria-thumbnail-04.webp`,
        source: 'https://omayatravel.com/wp-content/uploads/2026/05/Algeria-Desert.webp',
        alt: 'Natural sandstone arch in Algerian Sahara',
        width: 150,
        height: 150,
      },
    },
    {
      title: { text: 'Experience authentic Tuareg culture', linkText: '', link: '' },
      image: {
        src: `${ALGERIA_ASSET_BASE}/thumbnails/algeria-thumbnail-05.webp`,
        source: 'https://omayatravel.com/wp-content/uploads/2026/05/Algeria-Desert-Tadrart.webp',
        alt: 'Tuareg tea ceremony in Sahara',
        width: 150,
        height: 150,
      },
    },
  ],
  included: [
    'Accommodation as described',
    'Activities mentioned in itinerary',
    'Entry fees for listed sites',
    'Ground transport',
    'Local guide',
    'Meals listed in daily itinerary',
    'Omaya Travel representative',
  ],
  notIncluded: [
    'International flights',
    'Travel insurance',
    'Meals not listed in itinerary',
    'Single-room supplement',
  ],
  itinerary: [
    {
      day: 1,
      title: 'Arrival in Algiers. Meet the group and take a domestic flight to Djanet',
      description:
        'After making your own way to Algiers, you will meet the rest of the group and your tour leader at the airport before boarding the flight south to Djanet. The landscape below shifts from city to desert long before you land - your first hint of what lies ahead. Arriving in the evening, you are met by your local Tuareg team and transferred to your hotel for the night.',
      accommodation: 'Local hotel in Djanet',
      meals: [],
    },
    {
      day: 2,
      title: 'Into the Tadrart - El Berdj',
      description:
        "This is the day the desert opens up. Driving south from Djanet into the Tadrart - the red sandstone massif that forms one of the Sahara's most dramatic landscapes - you make your first stops at ancient rock engravings etched into the stone by peoples who lived here thousands of years before the desert came. By afternoon you reach El Berdj, a place of extraordinary stillness and beauty. Camp is set as the sun drops behind the rocks, casting long shadows across the sand. Your first walk here, in the golden hour before dusk, is something you will not easily forget.",
      accommodation: 'Wild camping in the desert',
      meals: ['breakfast', 'lunch', 'dinner'],
    },
    {
      day: 3,
      title: 'El Berdj - Moul Naga',
      description:
        "The gorge of El Berdj leads you into a different world - one of towering dunes, their colours shifting from deep red to soft pink depending on where the light falls. Today is one of the journey's most visually rich days, moving between vast sandscapes and galleries of rock art left by the people of the Neolithic era. You will see beautifully preserved engravings line the rock faces and paintings of cattle - a 6,000-year-old record of a time when this land was green and alive. Camp tonight is at Moul Naga, surrounded by dunes that seem to belong to another planet entirely.",
      accommodation: 'Wild camping in the desert',
      meals: ['breakfast', 'lunch', 'dinner'],
    },
    {
      day: 4,
      title: 'Moul Naga - Tamzdiga - Tin Merzouga',
      description:
        'The adventure continues among the striking dunes of Erg Tin Merzouga, some reaching up to 600 metres high. Along the way, we will discover impressive engravings and sites featuring magnificent Neolithic rock paintings, including depictions of oxen.',
      accommodation: 'Wild camping in the desert',
      meals: ['breakfast', 'lunch', 'dinner'],
    },
    {
      day: 5,
      title: 'Tin Merzouga to Adjlati',
      description:
        "The erg Tin Merzouga is one of the Sahara's great spectacles. The dunes here are among the highest in Algeria - and the colours move through a full spectrum of red, pink, and amber as the day progresses. You cross the wadi of Indjaren, pausing at more rock paintings and engravings that have survived here in the dry air for millennia. By afternoon, you arrive at Adjlati, a camp set among black sand dunes - a geological curiosity and a striking contrast to the fiery reds of the morning. The evenings here have a particular quality: cooler air, a fire, tea, and a sky dense with stars.",
      accommodation: 'Wild camping in the desert',
      meals: ['breakfast', 'lunch', 'dinner'],
    },
    {
      day: 6,
      title: 'The Stone Forest - Adaik',
      description:
        "The route today passes through landscapes that feel like they belong to a geological fairy tale. A stop at Tini for lunch breaks the morning's drive, and nearby, the engravings of the Crying Cow - one of the Tadrart's most celebrated and moving rock art sites, dating to around 6000 BC - reward anyone who makes the short walk to find them. Camp tonight is in Adaik, the so-called Stone Forest: an otherworldly terrain of wind-eroded sandstone columns and arches rising from the desert floor, their shadows lengthening as the sun goes down. It is the kind of place that makes you feel very small, in the best possible way.",
      accommodation: 'Wild camping in the desert',
      meals: ['breakfast', 'lunch', 'dinner'],
    },
    {
      day: 7,
      title: 'Wadi Essendilene - Erg Admer',
      description:
        "Today brings one of the journey's most unexpected pleasures. Deep in the canyon of Essendilene, a hidden wadi shelters oleanders, tamarisks, and palm trees - a pocket of green life in the heart of the Sahara, fed by secret gueltas (natural rock pools) that persist long after the rains have gone. This is also where you may encounter a Tuareg nomad family who still live here, as their ancestors have for generations, moving with the seasons and the water. Camp is made in the Erg Admer, a sea of classic Saharan dunes where sunset and sunrise are among the finest you will see on the entire journey. The light here has been painted by photographers and described by travellers for a century - and still, nothing quite prepares you for it.",
      accommodation: 'Wild camping in the desert',
      meals: ['breakfast', 'lunch', 'dinner'],
    },
    {
      day: 8,
      title: 'Tikobawin Arch - Return to Djanet',
      description:
        "The final day in the desert saves some of its best for last. Tikobawin is one of the Tadrart's great natural arches - a monumental rock formation that frames the sky like a doorway into another world. Nearby, Neolithic tombs and rock paintings add a layer of human history to the drama of the landscape, and the mountains of Tilalin provide a majestic backdrop for a last lunch in the wilderness at Timghas. By late afternoon you are back in Djanet, showering off the sand and dust of six days in the desert. The evening brings a visit to the Tuareg market - one of the most authentic in the region - followed by dinner at the hotel. A fitting close to a journey that rarely slows down long enough to feel ordinary.",
      accommodation: 'Local hotel in Djanet',
      meals: ['breakfast', 'lunch', 'dinner'],
    },
    {
      day: 9,
      title: 'Flight Djanet-Algiers. End of the tour',
      description:
        'Transfer to Djanet airport for your departure flight to Algiers. The tour ends upon arrival in Algiers.',
      accommodation: null,
      meals: [],
    },
  ],
  gallery: Array.from({ length: 12 }, (_, index) => ({
    src: `${ALGERIA_ASSET_BASE}/gallery/gallery-image-${index + 1}.webp`,
    alt: `Algeria desert expedition gallery image ${index + 1}`,
    width: 800,
    height: 1100,
  })),
  faq: {
    heading: CLASSIC_TOUR_FAQ_HEADING,
    intro: CLASSIC_TOUR_FAQ_INTRO,
    items: [
      classicToursFaqItem('Algeria'),
      {
        question: 'Do I need a visa for Algeria?',
        answer: [
          'Yes. Our local partner arranges an official invitation letter for your visa, which takes at least two months. Once you have the invitation, you receive the visa on arrival in Algeria and pay the fee directly to the immigration officers.',
        ],
      },
      {
        question: 'How late can I book?',
        answer: [
          'Bookings close two months before the departure date, so there is enough time to arrange your visa invitation.',
        ],
      },
      {
        question: 'Is it safe to travel to Tadrart Rouge?',
        answer: [
          'Yes. Tadrart Rouge is a safe and well-established Sahara destination. You travel the whole time with an experienced local team of guides and drivers who know the desert and its people well.',
        ],
      },
      {
        question: 'Where do we sleep?',
        answer: [
          'During the desert expedition you sleep in individual tents, so everyone has their own space. The two nights outside the desert are spent in a hotel.',
        ],
      },
      {
        question: 'What about toilets and showers?',
        answer: [
          'This is a wild camping trip, so there are no showers or toilets at the camps. Please bring your own hygiene products suitable for wild camping.',
        ],
      },
      {
        question: 'Can I charge my phone or camera?',
        answer: [
          'There is no electricity, mobile coverage or internet during the desert expedition. Bring power banks with enough capacity for your phone and camera for several days.',
        ],
      },
      {
        question: 'What food is served, and can you cater for dietary needs?',
        answer: [
          'Meals are simple and mostly vegetarian, with occasional meat or fish dishes. Some dietary requirements can be difficult to accommodate in the desert, so please check with us before booking.',
        ],
      },
      {
        question: 'The tour is rated Easy. How much walking is there?',
        answer: [
          'Walks are short, mostly on sand and to the rock art sites. Most distances are covered by 4x4.',
        ],
      },
      {
        question: 'How does the single supplement work?',
        answer: [
          'Tents are always individual, so you have your own tent in the desert at no extra cost. The single supplement covers a private room for the two hotel nights.',
        ],
      },
      {
        question: 'What should I wear?',
        answer: [
          'Loose, modest clothing is the most practical choice for the sun and is respectful of local customs. A scarf or a cheche (Tuareg headscarf) protects against sun and sand. Nights in the desert can be cold, so bring warm layers.',
        ],
      },
      {
        question: 'What luggage should I bring?',
        answer: [
          'Please bring a soft duffel bag rather than a hard suitcase, as it fits much better in the 4x4 vehicles.',
        ],
      },
      {
        question: 'What currency is used, and should I bring cash?',
        answer: [
          'The local currency is the Algerian dinar (DZD). ATMs and card payments are very limited in Djanet and don’t exist in the desert, so bring enough cash in euros for the whole trip. You can exchange money on arrival with the help of your local team. Plan for personal expenses, souvenirs, the visa fee and tips.',
        ],
      },
      {
        question: 'Should I tip the guides and drivers?',
        answer: [
          'Tipping is customary and much appreciated. We recommend tipping your local team, which includes the guides, drivers and cooks.',
        ],
      },
      {
        question: 'Can I photograph people?',
        answer: [
          'Always ask permission before photographing people, especially women. Please never touch the rock paintings or wet them for better photos, because this damages art that has survived for thousands of years.',
        ],
      },
      {
        question: 'Is alcohol available?',
        answer: ['No. Alcohol is not available during the tour.'],
      },
    ],
  },
  enquiry: {
    enabled: true,
    cta: 'Check Availability',
  },
  seo: {
    title: 'Algeria Desert Expedition (Tadrart Rouge) | Omaya Travel',
    description:
      '9-day Algeria desert expedition through Tadrart Rouge with Saharan camping, ancient rock art, Tuareg culture and spectacular dunes.',
  },
  source: {
    legacyUrl: 'https://omayatravel.com/tour-item/algeria-desert-expedition-tadrart-rouge/',
  },
};

const INDIA_HIGHLIGHTS = [
  [
    'A day with Mumbai’s dabbawalas',
    'mumbai-dabbawala',
    'A dabbawala carrying tiffin boxes in Mumbai',
  ],
  [
    'Dharavi through the eyes of its entrepreneurs',
    'tailor-workshop',
    'A tailor at work in a Dharavi workshop',
  ],
  ['Behind the scenes of Bollywood', 'film-set', 'A Bollywood film set in Mumbai'],
  [
    'The rock-cut temples of Ellora and the painted caves of Ajanta',
    'ellora-kailasa',
    'Kailasa Temple carved from the rock at Ellora',
  ],
  [
    'Jeep safaris in the core zones of Kanha National Park',
    'tiger-kanha',
    'A tiger in Kanha National Park',
  ],
] as const;

export const INDIA_MUMBAI_AJANTA_ELLORA_KANHA: TourDetailContent = {
  id: 'india-mumbai-ajanta-ellora-kanha-tour',
  slug: 'india-mumbai-ajanta-ellora-kanha-tour',
  title: 'Deccan Discovery: Mumbai to Kanha',
  destination: {
    country: 'India',
    region: 'Mumbai, Ellora, Ajanta, Kanha',
    startLocation: 'Mumbai',
    endLocation: 'Mumbai',
  },
  category: 'Classic Tours',
  fitnessLevel: 'Moderate',
  duration: {
    days: 10,
    nights: 9,
  },
  price: {
    amount: 2400,
    currency: 'EUR',
    unit: 'person',
  },
  groupSize: {
    min: 6,
    max: 12,
  },
  departures: ['2027-03-23', '2027-11-09'],
  heroImage: {
    src: `${INDIA_ASSET_BASE}/ajanta-hero.webp`,
    alt: 'The Buddhist caves of Ajanta carved into a river gorge, India',
    width: 2400,
    height: 1000,
  },
  introduction: [
    'India is not one place to see. It is many different worlds, sometimes just a journey apart. Over 10 days, this trip takes you through three of them: the energy of the city, the stories carved into stone, and the quiet of the forest.',
    'We begin in Mumbai, getting to know the city through the people who make it what it is — from the dabbawalas delivering thousands of lunches each day to the workshop owners of Dharavi and the crews bringing Bollywood films to life. From there, a train takes us inland to the rock-cut temples of Ellora and the ancient painted caves of Ajanta. We then fly to central India, where the sal forests of Kanha offer a very different pace of life — and a chance to explore the landscapes that inspired The Jungle Book.',
    'And while spotting a tiger would be unforgettable, it may not be the moment you remember most. It could be a morning spent with a dabbawala crew, a conversation in a Dharavi workshop, or the stillness of the forest at dawn. This is a journey that begins in the middle of the action and gradually makes room to slow down, look closer and take it all in.',
  ],
  highlights: INDIA_HIGHLIGHTS.map(([text, file, alt]) => ({
    title: { text, linkText: '', link: '' },
    image: {
      src: `${INDIA_ASSET_BASE}/thumbnails/${file}.webp`,
      alt,
      width: 150,
      height: 150,
    },
  })),
  included: [
    'Accommodation as described, in twin rooms',
    'Meals according to the daily description',
    'Domestic flights and the Vande Bharat train as described',
    'Ground transport in an air-conditioned vehicle',
    'Activities as mentioned, including 2 jeep safaris',
    'Entry fees for the mentioned sites',
    'Local English-speaking guides and a naturalist on every safari',
    'Village visit in Kanha',
    'Omaya Travel representative',
  ],
  notIncluded: [
    'International flights',
    'Indian visa',
    'Insurance',
    'Meals not mentioned',
    'Tips',
    'Single room supplement',
  ],
  itinerary: [
    {
      day: 1,
      title: 'Mumbai',
      description:
        'We’ll meet you at the airport and take you to the hotel, with time to settle in after your flight. Later in the afternoon, we’ll head to the Gateway of India and walk along the waterfront as the sun begins to set - an easy first evening to get to know Mumbai and each other.',
      accommodation: 'Hotel in Mumbai',
      meals: [],
    },
    {
      day: 2,
      title: 'A day with the dabbawalas',
      description:
        'Every working day, Mumbai’s dabbawalas deliver thousands of home-cooked lunches across the city, connecting kitchens and offices through a remarkable delivery system. We visit their headquarters in Dadar, where we’ll see how the tiffin boxes are sorted before heading out on the local train with them and learning how this daily routine has been running for generations. Lunch is included. Later, we stop for a look at Mahalaxmi Dhobi Ghat, Mumbai’s vast open-air laundry. The evening is yours to spend as you wish.',
      accommodation: 'Hotel in Mumbai',
      meals: ['breakfast', 'lunch'],
    },
    {
      day: 3,
      title: 'Behind the scenes of Bollywood',
      description:
        'Step into the world of Hindi cinema, from film sets and studios to the people who bring Bollywood stories to life. Lunch is included, and the evening is yours to spend as you wish.',
      accommodation: 'Hotel in Mumbai',
      meals: ['breakfast', 'lunch'],
    },
    {
      day: 4,
      title: 'Dharavi and the journey inland',
      description:
        'In the morning, a local guide introduces us to Dharavi, where recycling, pottery, leather and textile workshops are part of everyday life. It’s a chance to see another side of Mumbai, through the people and businesses that keep this neighbourhood moving. On the way to the station, we stop at Chhatrapati Shivaji Maharaj Terminus, Mumbai’s striking Victorian Gothic railway station. At 13:15, we board the Vande Bharat Express for the five-hour journey inland, watching the landscapes of Maharashtra unfold along the way. We arrive in Aurangabad at 18:43.',
      descriptionHighlights: [{ term: 'Dharavi', href: '/dharavi-mumbai-guide/' }],
      accommodation: 'Hotel in Aurangabad',
      meals: ['breakfast'],
    },
    {
      day: 5,
      title: 'Ellora, carved in stone',
      description:
        'We spend the day exploring Ellora, where Hindu, Buddhist and Jain temples were carved into the rock over several centuries. The highlight is Kailasa Temple, an extraordinary structure carved from a single mass of rock, from the top down. Seeing it in person makes the scale of the achievement even harder to comprehend. On the way back, we visit local Himroo weavers and stop at a market.',
      accommodation: 'Hotel in Aurangabad',
      meals: ['breakfast'],
    },
    {
      day: 6,
      title: 'Ajanta’s ancient paintings',
      description:
        'We drive to Ajanta, where around 30 Buddhist caves are carved into the rock above a river gorge. Inside, centuries-old paintings depict stories and scenes that have survived remarkably well over time. There’s plenty of walking and steps, with lunch near the site. In the evening, we fly back to Mumbai for one night.',
      accommodation: 'Hotel in Mumbai',
      meals: ['breakfast'],
    },
    {
      day: 7,
      title: 'Into the forest',
      description:
        'We take a morning flight to Jabalpur, followed by a roughly three-hour drive to Kanha. By afternoon, we arrive at the lodge and settle into a different pace. From here on, the forest sets the rhythm.',
      accommodation: 'Forest lodge in Kanha',
      meals: ['breakfast', 'dinner'],
    },
    {
      day: 8,
      title: 'First safari in Kanha',
      description:
        'We head out on our first jeep safari with a naturalist, keeping an eye out for tigers, leopards, sloth bears, gaur and the barasingha deer that Kanha has played a vital role in protecting. The rest of the day is yours. Take it slow at the lodge or join an optional visit to a Baiga or Gond village to learn more about the communities who call these forests home.',
      accommodation: 'Forest lodge in Kanha',
      meals: ['breakfast', 'lunch', 'dinner'],
    },
    {
      day: 9,
      title: 'Another day in Kanha',
      description:
        'We head out for a second safari, in the morning or afternoon, depending on the schedule. The rest of the day is yours to enjoy at your own pace: birdwatching, a walk around the lodge, a book in the shade, or simply taking in the quiet of the forest. In the evening, we come together for our last night in Kanha.',
      accommodation: 'Forest lodge in Kanha',
      meals: ['breakfast', 'lunch', 'dinner'],
    },
    {
      day: 10,
      title: 'Back to Mumbai',
      description:
        'After breakfast, we drive to Jabalpur for our flight back to Mumbai, scheduled to arrive at 14:05. This is where our journey ends, at Mumbai airport. If you’re flying home today, we recommend booking an evening departure and allowing enough time for your onward flight.',
      accommodation: null,
      meals: ['breakfast'],
    },
  ],
  gallery: (
    [
      ['gateway-of-india', 'The Gateway of India on the Mumbai waterfront'],
      ['marine-drive-mumbai', 'Marine Drive along the Mumbai seafront at dusk'],
      ['mumbai-dabbawala', 'A dabbawala with tiffin boxes in Mumbai'],
      ['dhobi-ghat', 'Mahalaxmi Dhobi Ghat, Mumbai’s open-air laundry'],
      ['film-set', 'A Bollywood film set in Mumbai'],
      ['tailor-workshop', 'A tailor at work in a Dharavi workshop'],
      ['csmt-mumbai', 'Chhatrapati Shivaji Maharaj Terminus in Mumbai'],
      ['ellora-kailasa', 'Kailasa Temple at Ellora'],
      ['kailasa-temple-aerial', 'Kailasa Temple at Ellora seen from above'],
      ['ajanta-caves', 'The Buddhist caves of Ajanta above the river gorge'],
      ['tiger-kanha', 'A tiger in Kanha National Park'],
      ['kanha-swamp-deer', 'Barasingha swamp deer in Kanha National Park'],
    ] as const
  ).map(([file, alt]) => ({
    src: `${INDIA_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width: 800,
    height: 1100,
  })),
  faq: {
    heading: 'Your Journey, Simplified.',
    intro:
      'Got questions about your upcoming adventure? Our FAQ section covers the essentials: visa requirements, accommodation, health, safety, packing advice and cultural tips. Find the quick answers you need to get your bags packed and your itinerary set.',
    items: [
      classicToursFaqItem('India'),
      {
        question: 'I’m travelling solo. Will I pay a single supplement?',
        answer: [
          'Not if you’re happy to share. We’ll pair you with another solo traveller of the same gender, in a twin room with two separate beds. You’ll both pay the standard price. If you’d prefer your own room, you can add a single supplement.',
        ],
      },
      {
        question: 'Will we see a tiger?',
        answer: [
          'We can’t promise a sighting — tigers are wild animals, and every safari is different. We’ll have two safaris in Kanha, accompanied by a naturalist, giving us opportunities to look for tigers and other wildlife. Kanha is also home to barasingha deer, gaur, langurs and hundreds of bird species, so there’s plenty to look out for beyond tigers.',
        ],
      },
      {
        question: 'Why do you need my passport details so early?',
        answer: [
          'Safari permits are issued by the forest department up to 120 days before the safari and are subject to availability, so we’ll aim to book as soon as the booking window opens. Permits are linked to your passport details, so please let us know if you renew your passport after booking.',
        ],
      },
      {
        question: 'How active is this trip?',
        answer: [
          'You’ll need a moderate level of fitness. The visits to Ajanta and Ellora involve several hours of walking, uneven surfaces and plenty of steps. In Mumbai, expect walking in the heat and crowds, while safaris mean early starts and travelling in open, sometimes bumpy jeeps.',
        ],
      },
      {
        question: 'Is the Dharavi walk respectful?',
        answer: [
          'Yes. The walk is led by a local organisation and focuses on Dharavi’s people, businesses and working communities. It’s an opportunity to learn about the neighbourhood beyond the stereotypes. Groups are small, and photography is restricted out of respect for residents and workers.',
        ],
      },
      {
        question: 'What should I pack?',
        answer: [
          'Bring light, breathable clothing, a hat, sunscreen and comfortable walking shoes. Clothes covering your shoulders and knees are useful for temple visits, along with footwear that’s easy to remove where required. For safaris, choose neutral colours and pack a light layer for early mornings. Keep your luggage light: the planned domestic flights allow 15 kg of checked baggage and 7 kg of hand luggage, subject to airline confirmation.',
        ],
      },
      {
        question: 'When should I arrive and leave?',
        answer: [
          'Ideally, arrive in Mumbai on the morning of Day 1 so you can join the welcome walk to the Gateway of India. If your flight arrives later, we’ll adjust the plan where possible. On Day 10, we expect to arrive back in Mumbai at 14:05. If you’re flying home that day, choose an evening or later departure and allow enough time for any terminal transfer and check-in.',
        ],
      },
      {
        question: 'Do I need a visa?',
        answer: [
          'Most travellers need a visa to enter India, and many nationalities are eligible to apply online for an e-Visa. Requirements depend on your passport, so check the official Indian visa website and apply well in advance.',
        ],
      },
      {
        question: 'What about the food?',
        answer: [
          'Indian food is wonderfully varied, with plenty of vegetarian options. Let us know about any dietary requirements when you book so we can communicate them to our local partners. Drink bottled or properly filtered water throughout the trip.',
        ],
      },
      {
        question: 'Who travels with the group?',
        answer: [
          'An Omaya Travel representative accompanies the group throughout the journey. Local English-speaking guides join us in Mumbai and Aurangabad, and each safari jeep has a naturalist.',
        ],
      },
      {
        question: 'Do I need travel insurance?',
        answer: [
          'Yes. Comprehensive travel insurance is required. Make sure your policy covers medical treatment, emergency evacuation and trip cancellation, and check that it covers the activities included in this itinerary.',
        ],
      },
    ],
  },
  enquiry: {
    enabled: true,
    cta: 'Check Availability',
  },
  seo: {
    title: 'India Small Group Tour: Mumbai, Ajanta, Ellora & Kanha',
    description:
      '10 days in India: Mumbai’s dabbawalas and Dharavi, the Ellora and Ajanta caves, and tiger safaris in Kanha. Small group with an Omaya tour leader.',
  },
  source: {
    legacyUrl: 'https://omayatravel.com/tour-item/india-mumbai-ajanta-ellora-kanha-tour/',
  },
};

export const TOUR_DETAIL_CONTENT: readonly TourDetailContent[] = [
  ALGERIA_DESERT_EXPEDITION_TADRART_ROUGE,
  INDIA_MUMBAI_AJANTA_ELLORA_KANHA,
  {
    id: 'bulgaria-beyond-the-ordinary',
    slug: 'bulgaria-beyond-the-ordinary',
    title: 'Bulgaria Beyond the Ordinary',
    destination: {
      country: 'Bulgaria',
      region: 'Sofia, Rila, Melnik, Rhodopes, Plovdiv, Veliko Tarnovo',
      startLocation: 'Sofia',
      endLocation: 'Sofia',
    },
    category: 'Classic Tours',
    fitnessLevel: 'Easy',
    duration: {
      days: 8,
      nights: 7,
    },
    price: {
      amount: 1050,
      currency: 'EUR',
      unit: 'person',
    },
    groupSize: {
      min: 6,
      max: 12,
    },
    departures: ['2027-05-14', '2027-09-10'],
    heroImage: {
      src: `${BULGARIA_ASSET_BASE}/bulgaria-tour-bgr.webp`,
      alt: 'Monument in the Bulgarian mountains',
      width: 1920,
      height: 800,
    },
    introduction: [
      'Bulgaria does not announce itself – it reveals itself slowly, layer by layer. A monastery hidden in a mountain valley. A tiny town carved into sandstone cliffs where the wine has been flowing since before memory. A village in the Rhodopes where an ancient bridal ritual is still performed with the same devotion as a thousand years ago. A brutalist monument abandoned on a mountaintop, swallowed by clouds and silence.',
      'This 8-day Bulgaria tour moves through a country that most travellers never find – not just the landmarks, but the moments between them. The lunch shared in a family home, the guesthouse at the end of a mountain road, the glass of wine poured by the person who grew the grapes. Every day uncovers something that stays with you long after the road ends.',
    ],
    highlights: [
      {
        title: {
          text: 'Exploring',
          linkText: ' Rila Monastery',
          link: '/the-complete-visitor-guide-to-rila-monastery/',
        },
        image: {
          src: `${BULGARIA_ASSET_BASE}/thumbnails/bulgaria-thumbnail-01.webp`,
          alt: 'Frescoes at Rila Monastery',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'Tasting wine in Melnik', linkText: '', link: '' },
        image: {
          src: `${BULGARIA_ASSET_BASE}/thumbnails/bulgaria-thumbnail-02.webp`,
          alt: 'Vineyards and rural scenery near Melnik, Bulgaria',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'The Bridal Face Painting Ritual', linkText: '', link: '' },
        image: {
          src: `${BULGARIA_ASSET_BASE}/thumbnails/bulgaria-thumbnail-03.webp`,
          alt: 'Traditional bridal face painting from the Rhodope region',
          width: 231,
          height: 150,
        },
      },
      {
        title: {
          text: 'Walking ',
          linkText: "Plovdiv's Old Town",
          link: 'https://www.visitplovdiv.com/en',
        },
        image: {
          src: `${BULGARIA_ASSET_BASE}/thumbnails/bulgaria-thumbnail-04.webp`,
          alt: 'Historic Plovdiv, Bulgaria',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'Exploring the forgotten Buzludzha', linkText: '', link: '' },
        image: {
          src: `${BULGARIA_ASSET_BASE}/thumbnails/bulgaria-thumbnail-05.webp`,
          alt: 'Buzludzha monument in Bulgaria',
          width: 231,
          height: 150,
        },
      },
    ],
    included: [
      'Accommodation as described',
      'Entry fees for the mentioned sites',
      'Ground transport',
      'Local guide',
      'Meals according to the daily description',
      'Omaya Travel representative',
    ],
    notIncluded: [
      'Activities as mentioned',
      'Flights',
      'Insurance',
      'Meals not mentioned',
      'Single room supplement',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Sofia',
        description:
          "Your journey begins in Sofia, Bulgaria's layered and energetic capital. Upon arrival, your driver will meet you at the airport for a smooth transfer to your hotel. The rest of the day is yours - settle in, take your first steps into the city, and let the atmosphere find you.",
        accommodation: '3* hotel in Sofia',
        meals: [],
      },
      {
        day: 2,
        title: 'Sofia City Tour & Surroundings',
        description:
          'Today you explore the heart of Sofia, built on the ruins of the ancient Roman city of Serdica. Churches, mosques, and Roman remains stand side by side in the city centre, telling a story of civilisations layered one upon the other. The afternoon takes you beyond the city to the tranquil shores of Pancharevo Lake for a relaxed lunch with scenic views, followed by a visit to the curious Bells Monument — a relic of the communist era where bells gifted by children from around the world create a quietly powerful space. The evening is yours to explore freely.',
        accommodation: '3* hotel in Sofia',
        meals: ['breakfast'],
      },
      {
        day: 3,
        title: 'Sofia - Rila Monastery - Melnik',
        description:
          "An early departure takes you south into the Rila Mountains, home to Bulgaria's most sacred landmark - Rila Monastery. Founded in the 10th century and nestled in a deep forested valley, the monastery stuns with its vivid frescoes, striped stone arches, and mountain stillness. The afternoon continues to Melnik, Bulgaria's smallest town, dramatically framed by sandstone pyramids and famous for centuries of winemaking. A visit to a local winery for a tasting rounds off the day before you settle into this singular little town for the night.",
        accommodation: 'local boutique hotel/guesthouse',
        meals: ['breakfast', 'wine tasting'],
      },
      {
        day: 4,
        title: 'Melnik - Ribnovo - Leshten',
        description:
          "Today the journey takes you deeper into the Rhodope Mountains - a landscape of rolling forests, ancient legends, and warm village hospitality. In Ribnovo, you are welcomed into a local home for a traditional lunch, before witnessing a demonstration of one of the Balkans' most extraordinary customs: the bridal face painting ritual, an intricate art found only in this region, where a bride's face is decorated in white and coloured patterns as part of a centuries-old wedding tradition. The afternoon drifts through a handful of picturesque mountain villages before the evening settles into a cosy guesthouse in Leshten or Kovachevitsa, where the true warmth of the Rhodopes comes to life.",
        accommodation: 'local boutique hotel/ guesthouse',
        meals: ['breakfast', 'lunch by local family'],
      },
      {
        day: 5,
        title: 'Leshten - Plovdiv',
        description:
          "A scenic four-hour transfer carries you from the quiet mountain villages to Plovdiv - one of Europe's oldest continuously inhabited cities and a former European Capital of Culture. Your guided tour winds through the Old Town's cobblestone streets, past beautifully preserved 19th-century merchant houses with their colourful facades and ornate interiors, and down to the ancient Roman Theatre - one of the best preserved in the world and still used for performances today. The evening is yours to explore at your own pace.",
        accommodation: '3* hotel in Plovdiv',
        meals: ['breakfast'],
      },
      {
        day: 6,
        title: 'Plovdiv - Veliko Tarnovo',
        description:
          "Leaving Plovdiv, the day unfolds through some of Bulgaria's most historically charged landscapes. A visit to Asen's Fortress offers dramatic views over the Rhodope foothills, followed by a stop at the Kazanluk Thracian Tomb or the Damascena Rose Complex — a fragrant window into Bulgaria's famed rose-oil heritage. The day closes with a striking detour to Buzludzha, the abandoned communist monument that crowns a mountain peak like a vision from another world, before arriving in Veliko Tarnovo for the night.",
        accommodation: 'local boutique hotel/guesthouse',
        meals: ['breakfast'],
      },
      {
        day: 7,
        title: 'Veliko Tarnovo - Krushuna Waterfalls - Devetashka Cave - Sofia',
        description:
          "The final full day begins with a tour of Veliko Tarnovo, the medieval capital of the Second Bulgarian Empire, dramatically set above the winding Yantra River. Tsarevets Fortress dominates the hilltop - once the seat of Bulgarian rulers, today a powerful symbol of the country's golden age. The old town's cobbled lanes are still lined with traditional craft workshops that have changed little over centuries. The afternoon takes you to Krushuna Waterfalls, where wooden pathways wind past turquoise pools and limestone cascades, and then to the vast Devetashka Cave, where natural skylights pierce the roof and fill the interior with cathedral-like light. By evening, the road leads back to Sofia.",
        accommodation: '3*hotel in Sofia',
        meals: ['breakfast'],
      },
      {
        day: 8,
        title: 'Departure',
        description:
          'A transfer to Sofia Airport according to your flight schedule brings this journey through Bulgaria to a close.',
        accommodation: null,
        meals: ['breakfast'],
      },
    ],
    gallery: [
      'Rila-Monasterry-Bulgaria-2.webp',
      'Buzludzha-Monument-3.webp',
      'Sofia-City-Tour-Bulgaria-4.webp',
      'Plovdiv-Roman-Theater-5.webp',
      'Veliko-Tarnovo-Bulgaria-6.webp',
      'Rural-Bulgaria-7.webp',
      'Devetashka-Cave-8.webp',
      'Rural-Bulgaria-9.webp',
      'Gelina-10.webp',
      'Rila-Monastery-Frescoes-11.webp',
      'Plovdiv-at-night-12.webp',
      'Gelina-Ritual-in-Ribnovo-1.webp',
    ].map((fileName, index) => ({
      src: `${BULGARIA_ASSET_BASE}/gallery/${fileName}`,
      alt: `Bulgaria tour gallery image ${index + 1}`,
      width: 800,
      height: 1100,
    })),
    gallerySubtitle: 'The Balkans at their most beautiful, most authentic, and most unexpected.',
    faq: {
      heading: 'Your Journey, Simplified.',
      intro:
        'Got questions about your upcoming adventure? Our FAQ section covers the essentials: visa requirements, accommodation, health, safety, packing advice and cultural tips. Find the quick answers you need to get your bags packed and your itinerary set.',
      items: [
        {
          question: 'What are classic tours, and what other tour types does Omaya offer?',
          answer: [
            "Our classic tours are open to everyone — solo travellers, couples, friends and families travelling together. They're the ideal choice if you want to share the experience with a mixed group of like-minded people from all walks of life, guided by our expert local teams at a pace that works for all.",
            'Alongside our classic tours, we also offer two specialist formats. Our solo traveller tours are designed specifically for those exploring on their own — with small groups, a carefully considered pace, and a natural setting for meeting fellow independent travellers. Our women-only tours create a warm, supportive environment for women who want to experience Bulgaria with the freedom and confidence that comes from travelling in an all-female group.',
            'Not sure which is right for you? Our team is happy to talk it through and help you find the best fit.',
          ],
        },
        {
          question: 'Is Bulgaria safe to travel to?',
          answer: [
            'Safety is rarely a concern in Bulgaria, even off the beaten path in villages and mountain areas. What makes the experience even smoother is having a Bulgarian local guide along the whole way, as you do on this tour — someone who knows the country well and can help you navigate quieter stops like the Rhodope villages with ease.',
          ],
        },
        {
          question: 'What is the best time of year to visit Bulgaria?',
          answer: [
            'Bulgaria is generally best visited in late spring (May–June) or early autumn (September), when temperatures are mild and the countryside is at its greenest without peak summer crowds or heat.',
          ],
        },
        {
          question: 'Do I need a visa to visit Bulgaria?',
          answer: [
            'Bulgaria is a full member of the Schengen Area, so travellers from the EU, UK, US, Canada, and around 59 other visa-exempt countries can enter for up to 90 days within any 180-day period without a visa. From late 2026, visa-exempt travellers will also need to apply for ETIAS authorisation online before departure, a quick process similar to the US ESTA. Travellers from countries without a visa-free agreement will need to apply for a Schengen visa in advance. Always confirm current requirements for your specific nationality with the Bulgarian embassy or consulate before booking.',
          ],
        },
        {
          question: 'What currency does Bulgaria use?',
          answer: [
            "Bulgaria adopted the euro as its official currency on 1 January 2026, replacing the Bulgarian lev, which stopped being legal tender on 1 February 2026. This means travellers no longer need to exchange currency separately for Bulgaria if they're already carrying euros — cards are widely accepted in cities, though smaller villages and family-run guesthouses on this tour may prefer cash.",
          ],
        },
        {
          question: 'What should I pack for a trip to Bulgaria?',
          answer: [
            'Layering is key, since this route moves between city streets, monastery grounds, mountain villages, and a cave, often within the same day — comfortable walking shoes, a light jacket or fleece for cooler mountain evenings, and a scarf or modest covering for visiting Rila Monastery and local churches are all worth packing. A reusable water bottle and a light rain layer are useful for the May departure especially.',
          ],
        },
        {
          question: 'What language is the tour conducted in?',
          answer: [
            'The tour is conducted in English, led by a local guide fluent in English throughout the itinerary.',
          ],
        },
        {
          question: 'How big is the group?',
          answer: ['Group size is 6 to 12 people.'],
        },
        {
          question: 'What type of accommodation is used on this tour?',
          answer: [
            'Accommodation is a mix of 3-star hotels in cities (Sofia, Plovdiv) and local boutique hotels or guesthouses in smaller towns and villages (Melnik, Leshten or Kovachevitsa, Veliko Tarnovo).',
          ],
        },
        {
          question: 'How much walking is involved?',
          answer: [
            "There's no need for a high fitness level — the tour involves moderate walking most days, over surfaces like cobblestones in Plovdiv and Veliko Tarnovo, wooden paths at Krushuna Waterfalls, and uneven ground at Devetashka Cave and Buzludzha. Comfortable walking shoes are recommended to make the most of it.",
          ],
        },
        {
          question: 'Can dietary restrictions and allergies be accommodated?',
          answer: [
            "Yes — let us know within 7 days of booking confirmation and we'll do our best to accommodate dietary restrictions and allergies, including for the home-hosted lunch in Ribnovo. In more remote areas we can't guarantee every request, so travellers should confirm meals and drinks are safe for them, particularly in smaller villages with limited options.",
          ],
        },
        {
          question: 'Is there a way to skip the single supplement as a solo traveller?',
          answer: [
            "Yes — solo travellers pay the single supplement at the time of booking, but it's refunded if Omaya Travel is able to pair them with a same-sex roommate for the trip. If no match can be found, the supplement stays in place and the traveller keeps their own room.",
          ],
        },
        {
          question: "What happens if the minimum group size isn't reached?",
          answer: [
            "If a tour doesn't reach its minimum group size, Omaya Travel will notify travellers at least 45 days before departure and offer either a re-costed trip at a new price or a full refund/credit.",
          ],
        },
      ],
    },
    enquiry: {
      enabled: true,
      cta: 'Check Availability',
    },
    seo: {
      title: 'Bulgaria Tour: Ultimate 8-Day Hidden Gems Adventure | Omaya Travel',
      description:
        'Eight-day Bulgaria tour through Sofia, Rila Monastery, Melnik, the Rhodopes, Plovdiv, Veliko Tarnovo, Buzludzha and other lesser-visited highlights.',
    },
    source: {
      legacyUrl: 'https://omayatravel.com/tour-item/tour-item-bulgaria-tour/',
    },
  },
  {
    id: 'kyrgyzstan-tour',
    slug: 'kyrgyzstan-tour',
    title: 'Kyrgyzstan Discovery Tour',
    destination: {
      country: 'Kyrgyzstan',
      region: 'Bishkek, Song Kul, Issyk-Kul, Karakol, Altyn Arashan',
      startLocation: 'Bishkek',
      endLocation: 'Bishkek',
    },
    category: 'Classic Tours',
    fitnessLevel: 'Easy',
    duration: {
      days: 10,
      nights: 9,
    },
    price: {
      amount: 1320,
      currency: 'EUR',
      unit: 'person',
    },
    groupSize: {
      min: 6,
      max: 12,
    },
    departures: ['2027-07-23', '2027-08-06'],
    heroImage: {
      src: `${KYRGYZSTAN_ASSET_BASE}/kyrgyzstan-tour-bgr.webp`,
      alt: 'Mountain landscape in Kyrgyzstan',
      width: 1230,
      height: 800,
    },
    introduction: [
      'Kyrgyzstan is one of the last places on earth where nomadic life is not a memory – it is the present. Its people still move with the seasons, still build their homes by hand, still trust the eagle and the horse as partners in daily life.',
      'This 10-day journey takes you from Bishkek’s Soviet-tinged streets deep into landscapes that feel like they belong to another century – Song Kul’s high pastures, Skazka’s red canyons, Altyn Arashan’s hidden hot springs. Every day brings a different face of this extraordinary country.',
      'But what stays with you longest will not be the scenery. It will be the evenings in a yurt camp, the bread in a homestay kitchen, the music drifting across a still lake at dusk. Kyrgyzstan does not perform its culture for tourists – it simply lives it, and for ten days, so will you.',
    ],
    highlights: [
      {
        title: {
          text: 'Sleeping in a yurt at ',
          linkText: 'Song Kul Lake',
          link: '/how-to-visit-song-kul-lake-in-kyrgyzstan/',
        },
        image: {
          src: `${KYRGYZSTAN_ASSET_BASE}/thumbnails/kyrgyzstan-thumbnail-01.webp`,
          alt: 'Yurt near Song Kul Lake',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'Eagle hunting demonstration', linkText: '', link: '' },
        image: {
          src: `${KYRGYZSTAN_ASSET_BASE}/thumbnails/kyrgyzstan-thumbnail-02.webp`,
          alt: 'Traditional eagle hunting demonstration in Kyrgyzstan',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'Horse riding on the alpine steppe', linkText: '', link: '' },
        image: {
          src: `${KYRGYZSTAN_ASSET_BASE}/thumbnails/kyrgyzstan-thumbnail-03.webp`,
          alt: 'Horses on Kyrgyz alpine grassland',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'The hot springs of Altyn Arashan', linkText: '', link: '' },
        image: {
          src: `${KYRGYZSTAN_ASSET_BASE}/thumbnails/kyrgyzstan-thumbnail-04.webp`,
          alt: 'Mountain valley at Altyn Arashan',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'Sharing meals with local families', linkText: '', link: '' },
        image: {
          src: `${KYRGYZSTAN_ASSET_BASE}/thumbnails/kyrgyzstan-thumbnail-05.webp`,
          alt: 'Traditional hospitality in Kyrgyzstan',
          width: 231,
          height: 150,
        },
      },
    ],
    included: [
      'Accommodation as described',
      'Activities as mentioned',
      'Entry fees for the mentioned sites',
      'Ground transport',
      'Local guide',
      'Meals according to the daily description',
      'Omaya Travel representative',
    ],
    notIncluded: ['Flights', 'Insurance', 'Meals not mentioned', 'Single room supplement'],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bishkek',
        description:
          "Your journey begins in Bishkek, Kyrgyzstan's relaxed and leafy capital. After arrival, your guide will meet you for a welcome briefing and orientation to set the tone for the days ahead. Enjoy some free time to get to know the capital of Kyrgyzstan. In the evening - dinner and a traditional folklore concert that offer your first real taste of Kyrgyz culture.",
        accommodation: '3* hotel in Bishkek (TWIN/DBL room)',
        meals: ['dinner'],
      },
      {
        day: 2,
        title: 'Ala Archa & Bishkek City Tour',
        description:
          'A full day exploring both the natural and urban heart of the capital region. The morning takes you to Ala Archa National Park, a stunning gorge of glacial rivers and pine forests just an hour from the city, before returning to Bishkek for an afternoon city tour through its wide Soviet-era boulevards, markets, and monuments.',
        accommodation: '3* hotel in Bishkek (TWIN/DBL room)',
        meals: ['breakfast', 'lunch'],
      },
      {
        day: 3,
        title: 'Bishkek - Kochkor - Song Kul',
        description:
          'Today the landscape opens up as you leave the city behind and head south toward the highlands. A stop in the small town of Kochkor for lunch gives you a first glimpse of rural Kyrgyz life before the road climbs steeply to Song Kul - a vast alpine lake sitting at over 3,000 metres, ringed by open grassland and nomadic summer camps. Dinner and your first night in a traditional yurt camp await.',
        accommodation: 'accommodation in yurt camp (up to 4 people per yurt)',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 4,
        title: 'Full Day at Song Kul',
        description:
          'There is nowhere to be today except here. The morning begins with a two-hour horse ride across the lakeside steppe, the water glittering below and the mountains above. The afternoon is yours - rest by the lake, wander the surrounding hills, or join an optional hike along the shore. All meals are taken at the yurt camp, where the food is simple, fresh, and deeply satisfying.',
        accommodation: 'accommodation in yurt camp (up to 4 people per yurt)',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 5,
        title: 'Song Kul - Kochkor - Bokonbaevo',
        description:
          "As you descend from Song Kul, the day brings one of the journey's most hands-on experiences - a yurt building demonstration, where you'll learn how these remarkable portable homes are constructed from the ground up. Lunch is shared in a local homestay in Kochkor before continuing south along the shores of Issyk-Kul to the village of Bokonbaevo, where dinner awaits at your yurt camp.",
        accommodation: 'accommodation in yurt camp (up to 4 people per yurt)',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 6,
        title: 'Eagle Hunting - Skazka Canyon - Barskoon - Karakol',
        description:
          "A day packed with some of the journey's most striking moments. The morning opens with an eagle hunting show - a rare and humbling encounter with one of Central Asia's oldest living traditions. From there, the road leads to Skazka Canyon, where wind-carved red and ochre formations rise dramatically from the lakeshore, and on through the lush Barskoon Valley before arriving in Karakol, the east's most characterful town, for a city tour, homestay lunch, and a restaurant dinner.",
        accommodation: 'local hotel/guethouse in Karakol (DBL/TWIN room)',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 7,
        title: 'Altyn Arashan Hot Springs',
        description:
          "An overnight escape into one of Kyrgyzstan's most peaceful corners. The trail to Altyn Arashan winds up through forest and river valley to a remote guesthouse where natural hot springs bubble up from the earth. After the days of riding and walking, soaking in the thermal waters surrounded by mountain silence feels like a well-earned reward.",
        accommodation: 'accommodation in a local guesthouse/homestay',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 8,
        title: 'Altyn Arashan - Cholpon-Ata',
        description:
          "Descending from the mountains, today you arrive on the northern shore of Issyk-Kul - one of the largest alpine lakes in the world. Cholpon-Ata is the shore's main resort town, and the afternoon is spent between its beach and the remarkable open-air Petroglyphs Museum, where thousands of ancient rock carvings tell the stories of the people who lived here long before the yurts. Lunch and dinner included.",
        accommodation: null,
        meals: ['lunch', 'dinner'],
      },
      {
        day: 9,
        title: 'Cholpon-Ata - Burana - Bishkek',
        description:
          "The final day brings two last encounters with Kyrgyzstan's layered history and living culture. A stop at the Burana Tower - a solitary 11th-century minaret rising from the Chuy Valley - is followed by the chance to witness Kok Boru, the ancient and thrilling horseback game that remains a cornerstone of Kyrgyz identity. Lunch is shared in a homestay before the road leads back to Bishkek for our last overnight in Bishkek",
        accommodation: null,
        meals: ['lunch'],
      },
      {
        day: 10,
        title: 'Departure from Bishkek',
        description: 'Transfer to the airport for the departure flight.',
        accommodation: null,
        meals: ['breakfast'],
      },
    ],
    gallery: [
      'kyrgyzstan-gallery-01.webp',
      'kyrgyzstan-gallery-02.webp',
      'kyrgyzstan-gallery-03.webp',
      'kyrgyzstan-gallery-04.webp',
      'kyrgyzstan-gallery-05.webp',
      'kyrgyzstan-gallery-06.webp',
      'kyrgyzstan-gallery-07.webp',
      'kyrgyzstan-gallery-08.webp',
      'kyrgyzstan-gallery-09.webp',
      'kyrgyzstan-gallery-10.webp',
      'kyrgyzstan-gallery-11.webp',
      'kyrgyzstan-gallery-12.webp',
    ].map((fileName, index) => ({
      src: `${KYRGYZSTAN_ASSET_BASE}/gallery/${fileName}`,
      alt: `Kyrgyzstan tour gallery image ${index + 1}`,
      width: 800,
      height: 1100,
    })),
    gallerySubtitle: "Central Asia's last great nomadic frontier, lived from the inside",
    faq: {
      heading: CLASSIC_TOUR_FAQ_HEADING,
      intro: CLASSIC_TOUR_FAQ_INTRO,
      items: [classicToursFaqItem('Kyrgyzstan')],
    },
    enquiry: {
      enabled: true,
      cta: 'Check Availability',
    },
    seo: {
      title: 'Kyrgyzstan Discovery Tour | Omaya Travel',
      description:
        'Ten-day Kyrgyzstan discovery tour featuring Bishkek, Song Kul, Issyk-Kul, yurt camps, eagle hunting, horse riding and Altyn Arashan.',
    },
    source: {
      legacyUrl: 'https://omayatravel.com/tour-item/kyrgyzstan-tour/',
    },
    departureReturn: {
      departure: 'Bishkek',
      return: 'Bishkek',
    },
  },
  {
    id: 'morocco-tour',
    slug: 'morocco-tour',
    title: 'Morocco – Blue Cities & Golden Dunes',
    destination: {
      country: 'Morocco',
      region: 'Casablanca, Chefchaouen, Fes, Merzouga, Marrakech',
      startLocation: 'Casablanca',
      endLocation: 'Marrakech',
    },
    category: 'Classic Tours',
    fitnessLevel: 'Easy',
    duration: {
      days: 12,
      nights: 11,
    },
    price: {
      amount: 2300,
      currency: 'EUR',
      unit: 'person',
    },
    groupSize: {
      min: 6,
      max: 12,
    },
    departures: ['2027-04-08', '2027-09-30'],
    heroImage: {
      src: `${MOROCCO_ASSET_BASE}/morocco-bgr.webp`,
      alt: 'Traditional Moroccan architecture and decorative tilework',
      width: 1600,
      height: 1066,
    },
    introduction: [
      'There is a moment, somewhere between the blue-washed alleys of Chefchaouen and the amber silence of the Sahara, when Morocco stops feeling like a destination and starts feeling like a dream you’ve had before. This 12-day journey is built around that feeling.',
      'We begin on the Atlantic coast, where the Hassan II Mosque rises from the ocean like a prayer made stone. We wind north through the Rif Mountains to Chefchaouen, where every wall is painted the colour of a cloudless sky. We walk the medieval lanes of Fes — the world’s largest car-free city — past tanneries that have worked leather the same way for a thousand years. We cross the Middle Atlas, pause in a cedar forest where wild Barbary macaques watch from the branches, and descend into the Sahara as the sun turns the Erg Chebbi dunes to fire.',
      'And then the quiet. Two nights camped among the dunes, with nothing above you but the Milky Way and nothing around you but the oldest silence on earth.',
      {
        text: 'From there, the journey carries you through the gorges of Todra, the valley of a thousand kasbahs, and the ancient earthen towers of ',
        linkText: 'Aït Ben Haddou',
        link: 'https://whc.unesco.org/en/list/444/',
        trailingText:
          ' — before the High Atlas Mountains deliver you, finally, into the organised chaos and intoxicating beauty of Marrakech.',
      },
    ],
    highlights: [
      {
        title: {
          text: 'Wander through Chefchaouen’s blue-washed alleyways, stumbling upon hidden squares and unexpected views.',
          linkText: '',
          link: '',
        },
        image: {
          src: `${MOROCCO_ASSET_BASE}/thumbnails/morocco-thumbnail-1.webp`,
          alt: 'Blue alleyway in Chefchaouen',
          width: 150,
          height: 150,
        },
        icon: 'favorite',
      },
      {
        title: {
          text: 'Stand at the edge of the Atlantic and look up at one of the largest mosques ever built.',
          linkText: '',
          link: '',
        },
        image: {
          src: `${MOROCCO_ASSET_BASE}/thumbnails/morocco-thumbnail-2.webp`,
          alt: 'Hassan II Mosque in Casablanca',
          width: 300,
          height: 300,
        },
        icon: 'mosque',
      },
      {
        title: {
          text: 'Walk through Volubilis, where ancient Roman mosaics and marble arches rise out of the Moroccan countryside.',
          linkText: '',
          link: '',
        },
        image: {
          src: `${MOROCCO_ASSET_BASE}/thumbnails/morocco-thumbnail-3.webp`,
          alt: 'Roman ruins at Volubilis',
          width: 300,
          height: 300,
        },
        icon: 'account_balance',
      },
      {
        title: {
          text: 'Step inside Fes el Bali, a medieval city where cars cannot enter and time stands still.',
          linkText: '',
          link: '',
        },
        image: {
          src: `${MOROCCO_ASSET_BASE}/thumbnails/morocco-thumbnail-4.webp`,
          alt: 'Historic medina and tanneries in Fes',
          width: 300,
          height: 300,
        },
        icon: 'temple_buddhist',
      },
      {
        title: {
          text: 'Wake before dawn and watch the towers of ',
          linkText: 'Aït Ben Haddou',
          link: 'https://whc.unesco.org/en/list/444/',
        },
        image: {
          src: `${MOROCCO_ASSET_BASE}/thumbnails/marocco-thumbnail-5.webp`,
          alt: 'Aït Ben Haddou at sunrise',
          width: 300,
          height: 300,
        },
        icon: 'wb_twilight',
      },
    ],
    included: [
      'Accommodation as described',
      'Activities as mentioned',
      'Ground transport',
      'Local guide',
      'Meals according to the daily description',
      'Omaya Travel representative',
    ],
    notIncluded: [
      'Entry fees for the mentioned sites',
      'Flights',
      'Insurance',
      'Meals not mentioned',
      'Single room supplement',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Casablanca',
        description:
          "Your journey begins the moment you land at Mohammed V International Airport. Flights arrive at different times, and that's fine. We coordinate around your group so everyone arrives on their own terms, and the adventure starts when you're ready. First stop: the Hassan II Mosque - rising straight out of the Atlantic, one of the largest mosques in the world and one of the very few open to non-Muslim visitors. From there, a slow walk along the Corniche as the sun drops toward the ocean. This is where Casablanca comes to life - locals, street food, sea breeze, no agenda. Your first real taste of Morocco at its own pace.",
        accommodation: 'Traditional Riad in the heart of the city.',
        meals: ['breakfast'],
      },
      {
        day: 2,
        title: 'Casablanca - Rabat - Chefchaouen',
        description:
          "The day starts in Rabat, Morocco's quiet, elegant capital. The Hassan Tower comes first - a 12th-century minaret frozen mid-construction, surrounded by hundreds of broken columns and centuries of history. Then it's on to the Kasbah of the Udayas, a fortified medina where whitewashed walls and bougainvillea-lined streets hang above the point where the river meets the Atlantic. After lunch, the group hits the road - a 5-hour drive north through the Rif Mountains, with the landscape changing the whole way up. Arrival in Chefchaouen comes as the evening light catches the famous blue alleyways.",
        accommodation: 'Hotel in the heart of the blue city.',
        meals: ['breakfast'],
      },
      {
        day: 3,
        title: 'Chefchaouen',
        description:
          'The morning starts with a guided walk through the blue medina - the best way to get your bearings in a city that was designed to make you pleasantly lost. Hidden squares, centuries-old walls, artisan workshops tucked behind unmarked doors. The afternoon is yours. Duck into a quiet alley, browse the relaxed shops, or follow the locals to Ras El-Ma - the mountain spring at the edge of town where ice-cold water flows year-round. For the adventurous, the hike up to the Spanish Mosque is worth every step, with one of the best sunset views in all of Morocco. As evening settles over the blue city, the group comes back together for a guided evening walk - when the alleyways empty out and Chefchaouen finally shows its quieter side.',
        accommodation: 'Hotel in the heart of the blue city.',
        meals: ['breakfast'],
      },
      {
        day: 4,
        title: 'Chefchaouen - Fes',
        description:
          "The day takes the group south, into the deep roots of Morocco's history. First stop: Volubilis - one of the best-preserved Roman ruins in North Africa. Walking through the ancient mosaics, marble arches and crumbling basilicas, it's hard not to feel the weight of what once stood here. A place that earns its time. From there, a stop in the imperial city of Meknes to take in the Bab El-Mansour gate - a monumental piece of Moroccan decorative architecture that stops you in your tracks, even on a short visit. By evening, the group rolls into Fes - Morocco's oldest imperial city and arguably its most layered. Two nights here. You'll need them.",
        accommodation: 'Traditional Riad.',
        meals: ['breakfast'],
      },
      {
        day: 5,
        title: 'Fes',
        description:
          "There is nowhere in Morocco - nowhere in the world - quite like Fes el Bali. A UNESCO-listed medieval city where cars cannot enter, the streets follow a 9th-century layout that has barely changed in over a thousand years. This morning, the group ventures deep inside with a guide who knows how to read it. The route winds through the famous Chouara Tanneries - a riot of colour and an assault on the senses (grab a sprig of fresh mint, you'll thank yourself later) - through the souks of the leather and brass workers, and to the grounds of Al Quaraouiyine, founded in 859 AD and recognised as the world's oldest continuously operating university. The afternoon is free. Wander, get lost, revisit a corner that caught your eye in the morning. Fes rewards the curious.",
        accommodation: 'Traditional Riad.',
        meals: ['breakfast'],
      },
      {
        day: 6,
        title: 'Fes - Merzouga',
        description:
          "A long drive south, but the road earns its keep. The first break comes in the Cedar Forest near Azrou, where a troop of wild Barbary macaques roam freely among the trees. They've grown comfortable around respectful visitors - a surprisingly intimate encounter in the middle of nowhere. Then the landscape takes over. Slowly, the mountain green gives way to desert ochre, the air dries out, and the horizon flattens. By the time Merzouga appears, the mood in the group has shifted. Just in time for sunset, everyone mounts a camel and heads into the Erg Chebbi dunes - the great sea of sand that marks Morocco's gateway to the Sahara. Tonight, a comfortable desert camp under a sky that reminds you how many stars there actually are.",
        accommodation: 'Hotel in Merzouga.',
        meals: ['breakfast'],
      },
      {
        day: 7,
        title: 'Merzouga',
        description:
          "This morning, the group heads to Khamlia, a small desert village known for its Gnawa heritage. Here, musicians welcome you with live Gnawa music - rhythmic, powerful and deeply rooted in the history of the region. It’s an atmospheric moment that adds another layer to the Sahara experience, beyond the dunes themselves. After the visit, the group returns to the desert camp. The afternoon is free to enjoy the dunes at your own pace - relax at camp, take in the silence of the desert, or simply watch the light shift across the sand. A second night at the camp, and another sky full of stars - the Milky Way arching overhead in one of the darkest places you'll find anywhere on earth.",
        accommodation: 'Desert camp.',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 8,
        title: 'Merzouga - Boumalne Dades',
        description:
          'The desert is behind you. Today, the landscape shifts again. The first stop is Todra Gorge - 300-metre sheer cliffs rising straight out of the earth, with a cold river running along the canyon floor. The best way through it is on foot, with the walls closing in on both sides. From there, the Dades Valley introduces one of Morocco\'s stranger sights - the so-called "monkey fingers", sandstone pillars eroded into shapes that look almost deliberately sculpted. The kind of landscape that makes you stop the car and just stare. Tonight, the group settles into a guesthouse in Boumalne Dades - a quiet base at the edge of the valley, with nothing urgent on the agenda.',
        accommodation: 'Traditional Riad.',
        meals: ['breakfast'],
      },
      {
        day: 9,
        title: 'Dades Valley - Aït Ben Haddou',
        description:
          "The drive west follows one of Morocco's great historic corridors - ancient fortified mud-brick kasbahs stretching across the pre-Saharan foothills, one after another, as far as the eye can see. A stop in Skoura to walk through its sprawling palm grove and explore the crumbling kasbahs half-swallowed by the landscape. On the road towards Tifoultoute, the group visits the Tawabil cooperative, a local initiative offering a closer look at traditional products, local know-how and community-based work in the region. Then a visit to the Atlas Film Studios in Ouarzazate - where the desert backdrops of countless epic productions were brought to life. Bigger and stranger than you'd expect. By afternoon, the group arrives at Aït Ben Haddou - well ahead of the day-trip crowds. A UNESCO World Heritage ksar that has stood here for centuries, and tonight, home. Accommodation is right inside the old village walls, in a kasbah-style guesthouse that makes it easy to forget what century you're in.",
        accommodation: 'Traditional Riad.',
        meals: ['breakfast'],
      },
      {
        day: 10,
        title: 'Aït Ben Haddou - Marrakech',
        description:
          "The alarm goes off before dawn. It's worth it. As the first light hits the ancient earthen towers of Aït Ben Haddou, the whole ksar turns gold. No day-trip crowds, no noise - just the group and one of those quietly extraordinary moments that only early risers ever get. After breakfast, the road climbs into the High Atlas Mountains via the Tizi n'Tichka pass - a winding, dramatic crossing through Berber villages and mountain scenery before the descent begins and the heat of the south rises up to meet you. By evening, Marrakech. The contrast after days in the desert and mountains is immediate and electric. The night is yours - if there's one recommendation, it's a rooftop drink above Djemaa el-Fna as the square below shifts into its nightly spectacle.",
        accommodation: 'Traditional Riad.',
        meals: ['breakfast'],
      },
      {
        day: 11,
        title: 'Marrakech',
        description:
          "A slower morning in the city. First, the Jardin Majorelle - the iconic cobalt-blue garden created by painter Jacques Majorelle and later brought back to life by Yves Saint Laurent. Then the Le Jardin Secret, tucked quietly inside the medina and somehow even more serene despite being steps from the busiest souks in Morocco. Lunch is at the Amal Women's Training Center - a social enterprise restaurant where the food is excellent and the proceeds support women from disadvantaged backgrounds. One of those places that feels good in every sense. The afternoon is entirely free. Lose yourself in the souks, book a hammam, or find a café and watch Marrakech do its thing.",
        accommodation: 'Traditional Riad.',
        meals: ['breakfast'],
      },
      {
        day: 12,
        title: 'Departure',
        description:
          "No agenda this morning. Sleep in, take a final walk through the souks, sit over a long breakfast in the medina, or head back to that one spot you've been thinking about since Day 3. Transfers to Marrakech Menara Airport are arranged around your flight. Everyone leaves at their own time. Bslama, Morocco. Until next time.",
        accommodation: null,
        meals: ['breakfast'],
      },
    ],
    gallery: Array.from({ length: 12 }, (_, index) => ({
      src: `${MOROCCO_ASSET_BASE}/gallery/morocco-gallery-${index + 1}.webp`,
      alt: `Morocco tour gallery image ${index + 1}`,
      width: 1200,
      height: 900,
    })),
    faq: {
      heading: 'Your Journey, Simplified.',
      intro:
        'Got questions about your upcoming adventure? Our FAQ section covers the essentials: visa requirements, accommodation, health, safety, packing advice and cultural tips. Find the quick answers you need to get your bags packed and your itinerary set.',
      items: [
        {
          question: 'What are classic tours, and what other tour types does Omaya offer?',
          answer: [
            "Our classic tours are open to everyone - solo travellers, couples, friends and families travelling together. They're the ideal choice if you want to share the experience with a mixed group of like-minded people from all walks of life, guided by our expert local teams at a pace that works for all.",
            'Alongside our classic tours, we also offer two specialist formats. Our solo traveller tours are designed specifically for those exploring on their own — with small groups, a carefully considered pace, and a natural setting for meeting fellow independent travellers. Our women-only tours create a warm, supportive environment for women who want to experience Morocco with the freedom and confidence that comes from travelling in an all-female group.',
            'Not sure which is right for you? Our team is happy to talk it through and help you find the best fit.',
          ],
        },
        {
          question: 'What should I expect from staying in a Riad?',
          answer: [
            'Riads are traditional Moroccan guesthouses built around a central courtyard — full of character, history and charm. Staying in one is an experience in itself, and a far more atmospheric alternative to a standard hotel. A few practical things to keep in mind: due to their age and central locations, heating and air conditioning can be inconsistent, and thick traditional walls sometimes limit Wi-Fi signal to common areas rather than individual rooms — mobile data is a reliable backup. Most riads have two or three floors with no elevator, so be prepared to carry your luggage up stairs.',
          ],
        },
        {
          question: 'How should I dress during the tour?',
          answer: [
            "Morocco is a Muslim-majority country with a strong culture of modesty, and dressing respectfully goes a long way. For both men and women, keeping shoulders and knees covered is recommended — especially in rural areas, religious sites, and smaller towns. Lightweight, loose-fitting layers work well and double up as protection from the sun. You don't need to overhaul your wardrobe — just pack with awareness and you'll feel comfortable wherever the itinerary takes you.",
          ],
        },
        {
          question: 'How physically demanding is this tour?',
          answer: [
            "The trip involves a mix of walking, hiking and long drives. Some days — like exploring Fes el Bali or hiking up to the Spanish Mosque in Chefchaouen — require a reasonable level of fitness and comfort on uneven, cobbled surfaces. The camel trek into the Sahara is gentle and short. Omaya rates this tour as easy; nothing on this itinerary requires athletic ability. If you have any specific concerns, speak to our team before booking and we'll give you an honest assessment.",
          ],
        },
        {
          question: 'What is the best time of year to do this tour?',
          answer: [
            "Spring (March to May) and autumn (September to November) are the sweet spots — comfortable temperatures across the mountains, desert and cities. Summer in the Sahara can be extremely hot, and mountain passes can be affected by snow in winter. We'll always advise on conditions closer to your travel date and let you know if anything is likely to affect the itinerary.",
          ],
        },
        {
          question: 'Do I need a visa to enter Morocco?',
          answer: [
            "Citizens of many countries — including the EU, UK, USA and Canada — do not require a visa for stays of up to 90 days. Requirements vary by nationality, so we recommend checking with your local Moroccan embassy or consulate ahead of travel. Your passport should also be valid for at least six months beyond your travel dates. Our team is happy to point you in the right direction if you're unsure.",
          ],
        },
        {
          question: 'What currency is used, and can I pay by card?',
          answer: [
            "Morocco's currency is the Moroccan Dirham (MAD). Cash is king for most day-to-day transactions — souks, street food, tipping and smaller guesthouses rarely accept cards. ATMs are widely available in cities, but scarcer in rural areas. We recommend arriving with some local currency and withdrawing cash in Casablanca, Fes or Marrakech before heading south. Note that Dirhams cannot be exchanged outside Morocco, so avoid withdrawing more than you need towards the end of your trip.",
          ],
        },
        {
          question: 'Is the tap water safe to drink?',
          answer: [
            "It's best to stick to bottled or filtered water throughout the trip. This applies to brushing teeth in more rural areas as well. Bottled water is cheap and widely available everywhere on the route, so you'll never be far from a safe supply.",
          ],
        },
        {
          question: 'How should I handle haggling in the souks?',
          answer: [
            "Haggling is a normal and expected part of shopping in Moroccan souks — it's a social exchange as much as a commercial one. A good rule of thumb: start at roughly half the asking price and meet somewhere in the middle. Never feel pressured, and never start negotiating for something you aren't genuinely prepared to buy. Your guide will give you tips on the ground and can help if you're unsure whether a price is fair.",
          ],
        },
        {
          question: 'What should I know about tipping?',
          answer: [
            "Tipping is customary in Morocco and genuinely appreciated. As a rough guide: restaurant meals 10–15% of the bill, local guides 50–100 MAD per day, drivers 20–50 MAD per day, and a small amount for anyone who assists with luggage or shows you around informally. We'll provide a full tipping guide before departure so you can arrive feeling confident and prepared.",
          ],
        },
        {
          question: 'Is Morocco safe to travel in?',
          answer: [
            "Morocco is widely considered one of the most welcoming and accessible destinations in North Africa, and millions of international visitors travel there safely every year. As with any destination, a degree of common sense goes a long way — keep an eye on your belongings in busy medinas, use recommended transport, and follow your guide's advice on the ground. Our local team monitors conditions throughout and will always brief you before and during the trip. We also stay in close contact with the FCO and equivalent travel advisories and will proactively communicate any relevant updates.",
          ],
        },
        {
          question: 'What vaccinations or health precautions do I need?',
          answer: [
            "No specific vaccinations are legally required for entry into Morocco from most countries, but it's always worth ensuring your routine vaccinations are up to date. Some travellers choose to get hepatitis A and typhoid cover as a precaution — your GP or a travel health clinic can advise based on your medical history. We also recommend packing a basic travel health kit including sun protection, rehydration sachets, and any personal prescription medication. Pharmacies are well stocked in cities, but harder to find in rural areas.",
          ],
        },
        {
          question: 'What language is spoken, and will I need to know any Arabic?',
          answer: [
            'Morocco is multilingual — Darija (Moroccan Arabic) and Tamazight (Berber) are the native languages, while French is widely spoken in cities, hotels and restaurants. English is increasingly common in tourist areas, and your Omaya guide will be with you throughout to bridge any gaps. That said, knowing a few words of Arabic or French goes a long way and is always warmly received. A simple "shukran" (thank you) will earn you a smile almost anywhere.',
          ],
        },
        {
          question: 'What food can I expect, and can dietary requirements be catered for?',
          answer: [
            "Moroccan cuisine is one of the great joys of any visit — think tagines slow-cooked with aromatic spices, freshly baked bread, vibrant salads, and pastilla, the remarkable sweet-savoury pastry. Meals are generous, communal and deeply satisfying. Vegetarian options are widely available and most dietary requirements can be accommodated with advance notice. Please let us know at the time of booking and we'll make sure the right arrangements are in place throughout the trip. Note that pork products and alcohol are not served in traditional Moroccan establishments, though international hotels may offer both.",
          ],
        },
      ],
    },
    enquiry: {
      enabled: true,
      cta: 'Check Availability',
    },
    seo: {
      title: 'Morocco – Blue Cities & Golden Dunes | Omaya Travel',
      description:
        'Twelve-day Morocco tour from Casablanca to Marrakech through Chefchaouen, Fes, Erg Chebbi, Todra Gorge, Aït Ben Haddou and the High Atlas.',
    },
    source: {
      legacyUrl: 'https://omayatravel.com/tour-item/morocco-tour/',
    },
    departureReturn: {
      departure: 'Casablanca',
      return: 'Marrakech',
    },
  },
  {
    id: 'women-only-tour-bulgaria',
    slug: 'women-only-tour-bulgaria',
    title: 'Bulgaria Beyond the Ordinary | Women only',
    destination: {
      country: 'Bulgaria',
      region: 'Sofia, Rila, Plovdiv, Rhodope Mountains',
      startLocation: 'Sofia',
      endLocation: 'Sofia',
    },
    category: 'Women only',
    fitnessLevel: 'Easy',
    duration: {
      days: 8,
      nights: 7,
    },
    price: {
      amount: 1050,
      currency: 'EUR',
      unit: 'person',
    },
    groupSize: {
      min: 6,
      max: 12,
    },
    departures: ['2027-09-10', '2027-09-24'],
    heroImage: {
      src: `${BULGARIA_WOMEN_ASSET_BASE}/bulgaria-women-only-bgr.webp`,
      alt: 'Women travelling through the mountains and villages of Bulgaria',
      width: 1600,
      height: 627,
    },
    introduction: [
      'This women-only tour Bulgaria does not announce itself — it reveals itself slowly, layer by layer. A monastery hidden in a mountain valley. A tiny town carved into sandstone cliffs where the wine has been flowing since before memory. A village in the Rhodopes where an ancient bridal ritual is still performed with the same devotion as a thousand years ago. A brutalist monument abandoned on a mountaintop, swallowed by clouds and silence.',
      'This 8-day journey moves through a Bulgaria that most travellers never find – not just the landmarks, but the moments between them. The lunch shared in a family home, the guesthouse at the end of a mountain road, the glass of wine poured by the person who grew the grapes. Every day uncovers something that stays with you long after the road ends.',
    ],
    highlights: [
      {
        title: {
          text: 'Exploring',
          linkText: ' Rila Monastery',
          link: '/the-complete-visitor-guide-to-rila-monastery/',
        },
        image: {
          src: `${BULGARIA_ASSET_BASE}/thumbnails/bulgaria-thumbnail-01.webp`,
          alt: 'Rila Monastery in Bulgaria',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'Tasting wine in Melnik', linkText: '', link: '' },
        image: {
          src: `${BULGARIA_ASSET_BASE}/thumbnails/bulgaria-thumbnail-02.webp`,
          alt: 'Wine tasting in Melnik',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'The Bridal Face Painting Ritual', linkText: '', link: '' },
        image: {
          src: `${BULGARIA_ASSET_BASE}/thumbnails/bulgaria-thumbnail-03.webp`,
          alt: 'Traditional bridal face painting ritual in Ribnovo',
          width: 231,
          height: 150,
        },
      },
      {
        title: {
          text: 'Walking ',
          linkText: "Plovdiv's Old Town",
          link: 'https://www.visitplovdiv.com/en',
        },
        image: {
          src: `${BULGARIA_ASSET_BASE}/thumbnails/bulgaria-thumbnail-04.webp`,
          alt: 'Plovdiv old town in Bulgaria',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'Exploring the forgotten Buzludzha', linkText: '', link: '' },
        image: {
          src: `${BULGARIA_ASSET_BASE}/thumbnails/bulgaria-thumbnail-05.webp`,
          alt: 'Buzludzha monument in Bulgaria',
          width: 231,
          height: 150,
        },
      },
    ],
    included: [
      'Accommodation as described',
      'Entry fees for the mentioned sites',
      'Ground transport',
      'Local guide',
      'Meals according to the daily description',
      'Omaya Travel representative',
    ],
    notIncluded: [
      'Activities as mentioned',
      'Flights',
      'Insurance',
      'Meals not mentioned',
      'Single room supplement',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Sofia',
        description:
          "Your journey begins in Sofia, Bulgaria's layered and energetic capital. Upon arrival, your driver will meet you at the airport for a smooth transfer to your hotel. The rest of the day is yours - settle in, take your first steps into the city, and let the atmosphere find you.",
        accommodation: '3* hotel in Sofia',
        meals: [],
      },
      {
        day: 2,
        title: 'Sofia City Tour & Surroundings',
        description:
          'Today you explore the heart of Sofia, built on the ruins of the ancient Roman city of Serdica. Churches, mosques, and Roman remains stand side by side in the city centre, telling a story of civilisations layered one upon the other. The afternoon takes you beyond the city to the tranquil shores of Pancharevo Lake for a relaxed lunch with scenic views, followed by a visit to the curious Bells Monument — a relic of the communist era where bells gifted by children from around the world create a quietly powerful space. The evening is yours to explore freely.',
        accommodation: '3* hotel in Sofia',
        meals: ['breakfast'],
      },
      {
        day: 3,
        title: 'Sofia - Rila Monastery - Melnik',
        description:
          "An early departure takes you south into the Rila Mountains, home to Bulgaria's most sacred landmark - Rila Monastery. Founded in the 10th century and nestled in a deep forested valley, the monastery stuns with its vivid frescoes, striped stone arches, and mountain stillness. The afternoon continues to Melnik, Bulgaria's smallest town, dramatically framed by sandstone pyramids and famous for centuries of winemaking. A visit to a local winery for a tasting rounds off the day before you settle into this singular little town for the night.",
        accommodation: 'Local boutique hotel/guesthouse',
        meals: ['breakfast', 'wine tasting'],
      },
      {
        day: 4,
        title: 'Melnik - Ribnovo - Leshten',
        description:
          "Today the journey takes you deeper into the Rhodope Mountains - a landscape of rolling forests, ancient legends, and warm village hospitality. In Ribnovo, you are welcomed into a local home for a traditional lunch, before witnessing a demonstration of one of the Balkans' most extraordinary customs: the bridal face painting ritual, an intricate art found only in this region, where a bride's face is decorated in white and coloured patterns as part of a centuries-old wedding tradition. The afternoon drifts through a handful of picturesque mountain villages before the evening settles into a cosy guesthouse in Leshten or Kovachevitsa, where the true warmth of the Rhodopes comes to life.",
        accommodation: 'Local boutique hotel/guesthouse',
        meals: ['breakfast', 'lunch by local family'],
      },
      {
        day: 5,
        title: 'Leshten - Plovdiv',
        description:
          "A scenic four-hour transfer carries you from the quiet mountain villages to Plovdiv - one of Europe's oldest continuously inhabited cities and a former European Capital of Culture. Your guided tour winds through the Old Town's cobblestone streets, past beautifully preserved 19th-century merchant houses with their colourful facades and ornate interiors, and down to the ancient Roman Theatre - one of the best preserved in the world and still used for performances today. The evening is yours to explore at your own pace.",
        accommodation: '3* hotel in Plovdiv',
        meals: ['breakfast'],
      },
      {
        day: 6,
        title: 'Plovdiv - Veliko Tarnovo',
        description:
          "Leaving Plovdiv, the day unfolds through some of Bulgaria's most historically charged landscapes. A visit to Asen's Fortress offers dramatic views over the Rhodope foothills, followed by a stop at the Kazanluk Thracian Tomb or the Damascena Rose Complex — a fragrant window into Bulgaria's famed rose-oil heritage. The day closes with a striking detour to Buzludzha, the abandoned communist monument that crowns a mountain peak like a vision from another world, before arriving in Veliko Tarnovo for the night.",
        accommodation: 'Local boutique hotel/guesthouse',
        meals: ['breakfast'],
      },
      {
        day: 7,
        title: 'Veliko Tarnovo - Krushuna Waterfalls - Devetashka Cave - Sofia',
        description:
          "The final full day begins with a tour of Veliko Tarnovo, the medieval capital of the Second Bulgarian Empire, dramatically set above the winding Yantra River. Tsarevets Fortress dominates the hilltop - once the seat of Bulgarian rulers, today a powerful symbol of the country's golden age. The old town's cobbled lanes are still lined with traditional craft workshops that have changed little over centuries. The afternoon takes you to Krushuna Waterfalls, where wooden pathways wind past turquoise pools and limestone cascades, and then to the vast Devetashka Cave, where natural skylights pierce the roof and fill the interior with cathedral-like light. By evening, the road leads back to Sofia.",
        accommodation: '3* hotel in Sofia',
        meals: ['breakfast'],
      },
      {
        day: 8,
        title: 'Departure',
        description:
          'A transfer to Sofia Airport according to your flight schedule brings this journey through Bulgaria to a close.',
        accommodation: null,
        meals: ['breakfast'],
      },
    ],
    gallery: [
      'Rila-Monasterry-Bulgaria-2.webp',
      'Buzludzha-Monument-3.webp',
      'Sofia-City-Tour-Bulgaria-4.webp',
      'Plovdiv-Roman-Theater-5.webp',
      'Veliko-Tarnovo-Bulgaria-6.webp',
      'Rural-Bulgaria-7.webp',
      'Devetashka-Cave-8.webp',
      'Rural-Bulgaria-9.webp',
      'Gelina-10.webp',
      'Rila-Monastery-Frescoes-11.webp',
      'Plovdiv-at-night-12.webp',
      'Gelina-Ritual-in-Ribnovo-1.webp',
    ].map((fileName, index) => ({
      src: `${BULGARIA_ASSET_BASE}/gallery/${fileName}`,
      alt: `Bulgaria women-only tour gallery image ${index + 1}`,
      width: 800,
      height: 1100,
    })),
    faq: {
      heading: 'Your Journey, Simplified.',
      intro:
        'Got questions about your upcoming adventure? Our FAQ section covers the essentials: visa requirements, accommodation, health, safety, packing advice and cultural tips. Find the quick answers you need to get your bags packed and your itinerary set.',
      items: [
        {
          question: 'What makes this a women-only tour, and who will be leading the group?',
          answer: [
            "This tour is designed exclusively for women, creating a relaxed, supportive atmosphere where you can travel freely and connect with like-minded women along the way. You'll be guided by a local female guide and accompanied by a woman from the Omaya Travel team throughout the trip, so female support is with you at every stage.",
            "The one exception is transport: local drivers, who are contracted separately for ground transport, may be men. They're experienced, vetted professionals, but are not part of the core guiding team you'll be spending your days with.",
            'Not sure if this is the right fit for you? Our team is happy to talk it through and help you find the best tour for your trip.',
          ],
        },
        {
          question: 'Can I bring my son/partner/male family member?',
          answer: [
            "This tour is reserved exclusively for women, so male travellers — including partners or family members — aren't able to join, regardless of age or relationship to the traveller.",
          ],
        },
        {
          question: 'Is this tour suitable for solo women travellers?',
          answer: [
            "Yes — many women join solo. You'll be part of a small, supportive all-female group, with the option to share a room with another traveller (matched by Omaya Travel) or book a private room with the single supplement.",
          ],
        },
        {
          question: 'Is Bulgaria safe to travel to?',
          answer: [
            'Safety is rarely a concern in Bulgaria, even off the beaten path in villages and mountain areas. What makes the experience even smoother is having a Bulgarian local guide along the whole way, as you do on this tour — someone who knows the country well and can help you navigate quieter stops like the Rhodope villages with ease.',
          ],
        },
        {
          question: 'What is the best time of year to visit Bulgaria?',
          answer: [
            'Bulgaria is generally best visited in late spring (May–June) or early autumn (September), when temperatures are mild and the countryside is at its greenest without peak summer crowds or heat.',
          ],
        },
        {
          question: 'Do I need a visa to visit Bulgaria?',
          answer: [
            'Bulgaria is a full member of the Schengen Area, so travellers from the EU, UK, US, Canada, and around 59 other visa-exempt countries can enter for up to 90 days within any 180-day period without a visa. From late 2026, visa-exempt travellers will also need to apply for ETIAS authorisation online before departure, a quick process similar to the US ESTA. Travellers from countries without a visa-free agreement will need to apply for a Schengen visa in advance.',
            'Always confirm current requirements for your specific nationality with the Bulgarian embassy or consulate before booking.',
          ],
        },
        {
          question: 'What currency does Bulgaria use?',
          answer: [
            "Bulgaria adopted the euro as its official currency on 1 January 2026, replacing the Bulgarian lev, which stopped being legal tender on 1 February 2026. This means travellers no longer need to exchange currency separately for Bulgaria if they're already carrying euros — cards are widely accepted in cities, though smaller villages and family-run guesthouses on this tour may prefer cash.",
          ],
        },
        {
          question: 'What should I pack for a trip to Bulgaria?',
          answer: [
            'Layering is key, since this route moves between city streets, monastery grounds, mountain villages, and a cave, often within the same day — comfortable walking shoes, a light jacket or fleece for cooler mountain evenings, and a scarf or modest covering for visiting Rila Monastery and local churches are all worth packing. A reusable water bottle and a light rain layer are useful for the May departure especially.',
          ],
        },
        {
          question: 'What language is the tour conducted in?',
          answer: [
            'The tour is conducted in English, led by a local female guide fluent in English throughout the itinerary.',
          ],
        },
        {
          question: 'How big is the group?',
          answer: ['Group size is 6 to 12 people.'],
        },
        {
          question: 'What type of accommodation is used on this tour?',
          answer: [
            'Accommodation is a mix of 3-star hotels in cities (Sofia, Plovdiv) and local boutique hotels or guesthouses in smaller towns and villages (Melnik, Leshten or Kovachevitsa, Veliko Tarnovo).',
          ],
        },
        {
          question: 'What kind of walking should I expect on this trip?',
          answer: [
            "There's no need for a high fitness level — the tour involves moderate walking most days, over surfaces like cobblestones in Plovdiv and Veliko Tarnovo, wooden paths at Krushuna Waterfalls, and uneven ground at Devetashka Cave and Buzludzha. Comfortable walking shoes are recommended to make the most of it.",
          ],
        },
        {
          question: 'Can dietary restrictions and allergies be accommodated?',
          answer: [
            "Yes — let us know within 7 days of booking confirmation and we'll do our best to accommodate dietary restrictions and allergies, including for the home-hosted lunch in Ribnovo. In more remote areas we can't guarantee every request, so travellers should confirm meals and drinks are safe for them, particularly in smaller villages with limited options.",
          ],
        },
        {
          question: 'Is there a way to skip the single supplement as a solo traveller?',
          answer: [
            "Yes — solo travellers pay the single supplement at the time of booking, but it's refunded if Omaya Travel is able to pair them with another woman on the tour as a roommate. If no match can be found, the supplement stays in place and the traveller keeps their own room.",
          ],
        },
        {
          question: "What happens if the minimum group size isn't reached?",
          answer: [
            "If the minimum number of travellers isn't met, Omaya Travel gives at least 45 days' notice before departure and offers two options: proceed with the tour at a re-costed price, or receive a full refund or credit.",
          ],
        },
      ],
    },
    enquiry: {
      enabled: true,
      cta: 'Check Availability',
    },
    seo: {
      title: 'Bulgaria Beyond the Ordinary | Women only | Omaya Travel',
      description:
        'Women-only small-group tour through Bulgaria with Sofia, Rila Monastery, Plovdiv, Rhodope villages and local cultural encounters.',
    },
    source: {
      legacyUrl: 'https://omayatravel.com/tour-item/women-only-tour-bulgaria/',
    },
  },
  {
    id: 'women-only-tour-kyrgyzstan',
    slug: 'women-only-tour-kyrgyzstan',
    title: 'Kyrgyzstan Discovery Tour | Women only',
    destination: {
      country: 'Kyrgyzstan',
      region: 'Bishkek, Issyk-Kul, Song Kul',
      startLocation: 'Bishkek',
      endLocation: 'Bishkek',
    },
    category: 'Women only',
    fitnessLevel: 'Easy',
    duration: {
      days: 10,
      nights: 9,
    },
    price: {
      amount: 1320,
      currency: 'EUR',
      unit: 'person',
    },
    groupSize: {
      min: 6,
      max: 12,
    },
    departures: ['2027-08-13'],
    heroImage: {
      src: `${KYRGYZSTAN_WOMEN_ASSET_BASE}/kyrgyzstan-women-only-bgr.webp`,
      alt: 'Women-only tour group in Kyrgyzstan mountain landscape',
      width: 1600,
      height: 753,
    },
    introduction: [
      'This women-only tour Kyrgyzstan invites a small group of women into a landscape where nomadic life is not a memory — it is the present. Its people still move with the seasons, still build their homes by hand, still trust the eagle and the horse as partners in daily life.',
      'This 10-day journey takes you from Bishkek’s Soviet-tinged streets deep into landscapes that feel like they belong to another century – Song Kul’s high pastures, Skazka’s red canyons, Altyn Arashan’s hidden hot springs. Every day brings a different face of this extraordinary country.',
      'But what stays with you longest will not be the scenery. It will be the evenings in a yurt camp, the bread in a homestay kitchen, the music drifting across a still lake at dusk. Kyrgyzstan does not perform its culture for tourists – it simply lives it, and for ten days, so will you.',
    ],
    highlights: [
      {
        title: {
          text: 'Sleeping in a yurt at ',
          linkText: 'Song Kul Lake',
          link: '/how-to-visit-song-kul-lake-in-kyrgyzstan/',
        },
        image: {
          src: `${KYRGYZSTAN_ASSET_BASE}/thumbnails/kyrgyzstan-thumbnail-01.webp`,
          alt: 'Traditional yurt camp in Kyrgyzstan',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'Eagle hunting demonstration', linkText: '', link: '' },
        image: {
          src: `${KYRGYZSTAN_ASSET_BASE}/thumbnails/kyrgyzstan-thumbnail-02.webp`,
          alt: 'Traditional eagle hunting demonstration in Kyrgyzstan',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'Horse riding on the alpine steppe', linkText: '', link: '' },
        image: {
          src: `${KYRGYZSTAN_ASSET_BASE}/thumbnails/kyrgyzstan-thumbnail-03.webp`,
          alt: 'Horses on Kyrgyz alpine grassland',
          width: 231,
          height: 150,
        },
      },
      {
        title: {
          text: 'The hot springs of ',
          linkText: 'Altyn Arashan',
          link: 'https://en.wikipedia.org/wiki/Altyn_Arashan',
        },
        image: {
          src: `${KYRGYZSTAN_ASSET_BASE}/thumbnails/kyrgyzstan-thumbnail-04.webp`,
          alt: 'Mountain valley at Altyn Arashan in Kyrgyzstan',
          width: 231,
          height: 150,
        },
      },
      {
        title: { text: 'Sharing meals with local families', linkText: '', link: '' },
        image: {
          src: `${KYRGYZSTAN_ASSET_BASE}/thumbnails/kyrgyzstan-thumbnail-05.webp`,
          alt: 'Mountain pass in Kyrgyzstan',
          width: 231,
          height: 150,
        },
      },
    ],
    departureReturn: {
      departure: 'Bishkek, Kyrgyzstan',
      return: 'Bishkek, Kyrgyzstan',
    },
    included: [
      'Accommodation as described',
      'Activities as mentioned',
      'Entry fees for the mentioned sites',
      'Insurance',
      'Local guide',
      'Meals according to the daily description',
      'Omaya Travel representative',
    ],
    notIncluded: [
      'Flights',
      'Ground transport',
      'Meals not mentioned',
      'Single room supplement – EUR 100',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Bishkek',
        description:
          "Your journey begins in Bishkek, Kyrgyzstan's relaxed and leafy capital. After arrival, your guide will meet you for a welcome briefing and orientation to set the tone for the days ahead. Enjoy some free time to get to know the capital of Kyrgyzstan. In the evening - dinner and a traditional folklore concert that offer your first real taste of Kyrgyz culture.",
        accommodation: '3* hotel in Bishkek (TWIN/DBL room)',
        meals: ['dinner'],
      },
      {
        day: 2,
        title: 'Ala Archa & Bishkek City Tour',
        description:
          'A full day exploring both the natural and urban heart of the capital region. The morning takes you to Ala Archa National Park, a stunning gorge of glacial rivers and pine forests just an hour from the city, before returning to Bishkek for an afternoon city tour through its wide Soviet-era boulevards, markets, and monuments.',
        accommodation: '3* hotel in Bishkek (TWIN/DBL room)',
        meals: ['breakfast', 'lunch'],
      },
      {
        day: 3,
        title: 'Bishkek - Kochkor - Song Kul',
        description:
          'Today the landscape opens up as you leave the city behind and head south toward the highlands. A stop in the small town of Kochkor for lunch gives you a first glimpse of rural Kyrgyz life before the road climbs steeply to Song Kul - a vast alpine lake sitting at over 3,000 metres, ringed by open grassland and nomadic summer camps. Dinner and your first night in a traditional yurt camp await.',
        accommodation: 'accommodation in yurt camp (up to 4 people per yurt)',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 4,
        title: 'Full Day at Song Kul',
        description:
          'There is nowhere to be today except here. The morning begins with a two-hour horse ride across the lakeside steppe, the water glittering below and the mountains above. The afternoon is yours - rest by the lake, wander the surrounding hills, or join an optional hike along the shore. All meals are taken at the yurt camp, where the food is simple, fresh, and deeply satisfying.',
        accommodation: 'accommodation in yurt camp (up to 4 people per yurt)',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 5,
        title: 'Song Kul - Kochkor - Bokonbaevo',
        description:
          "As you descend from Song Kul, the day brings one of the journey's most hands-on experiences - a yurt building demonstration, where you'll learn how these remarkable portable homes are constructed from the ground up. Lunch is shared in a local homestay in Kochkor before continuing south along the shores of Issyk-Kul to the village of Bokonbaevo, where dinner awaits at your yurt camp.",
        accommodation: 'accommodation in yurt camp (up to 4 people per yurt)',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 6,
        title: 'Eagle Hunting - Skazka Canyon - Barskoon - Karakol',
        description:
          "A day packed with some of the journey's most striking moments. The morning opens with an eagle hunting show - a rare and humbling encounter with one of Central Asia's oldest living traditions. From there, the road leads to Skazka Canyon, where wind-carved red and ochre formations rise dramatically from the lakeshore, and on through the lush Barskoon Valley before arriving in Karakol, the east's most characterful town, for a city tour, homestay lunch, and a restaurant dinner.",
        accommodation: 'Local hotel/guesthouse in Karakol (DBL/TWIN room)',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 7,
        title: 'Altyn Arashan Hot Springs',
        description:
          "An overnight escape into one of Kyrgyzstan's most peaceful corners. The trail to Altyn Arashan winds up through forest and river valley to a remote guesthouse where natural hot springs bubble up from the earth. After the days of riding and walking, soaking in the thermal waters surrounded by mountain silence feels like a well-earned reward.",
        accommodation: 'accommodation in a local guesthouse/homestay',
        meals: ['breakfast', 'lunch', 'dinner'],
      },
      {
        day: 8,
        title: 'Altyn Arashan - Cholpon-Ata',
        description:
          "Descending from the mountains, today you arrive on the northern shore of Issyk-Kul - one of the largest alpine lakes in the world. Cholpon-Ata is the shore's main resort town, and the afternoon is spent between its beach and the remarkable open-air Petroglyphs Museum, where thousands of ancient rock carvings tell the stories of the people who lived here long before the yurts. Lunch and dinner included.",
        accommodation: null,
        meals: [],
      },
      {
        day: 9,
        title: 'Cholpon-Ata - Burana - Bishkek',
        description:
          "The final day brings two last encounters with Kyrgyzstan's layered history and living culture. A stop at the Burana Tower - a solitary 11th-century minaret rising from the Chuy Valley - is followed by the chance to witness Kok Boru, the ancient and thrilling horseback game that remains a cornerstone of Kyrgyz identity. Lunch is shared in a homestay before the road leads back to Bishkek for our last overnight in Bishkek",
        accommodation: null,
        meals: [],
      },
      {
        day: 10,
        title: 'Departure from Bishkek',
        description: 'Transfer to the airport for the departure flight.',
        accommodation: null,
        meals: ['breakfast'],
      },
    ],
    gallery: Array.from({ length: 12 }, (_, index) => ({
      src: `${KYRGYZSTAN_ASSET_BASE}/gallery/kyrgyzstan-gallery-${String(index + 1).padStart(2, '0')}.webp`,
      alt: `Kyrgyzstan women-only tour gallery image ${index + 1}`,
      width: 800,
      height: 1100,
    })),
    enquiry: {
      enabled: true,
      cta: 'Check Availability',
    },
    seo: {
      title: 'Kyrgyzstan Discovery Tour | Women only | Omaya Travel',
      description:
        'Women-only small-group tour through Kyrgyzstan with yurt stays, Song Kul Lake, mountain passes and local cultural encounters.',
    },
    source: {
      legacyUrl: 'https://omayatravel.com/tour-item/women-only-tour-kyrgyzstan/',
    },
  },
  {
    id: 'women-only-tour-india',
    slug: 'women-only-tour-india',
    title: 'She Explores – India’s Royal & Spiritual Trail | Women only',
    destination: {
      country: 'India',
      region: 'New Delhi, Jaipur, Agra, Varanasi',
      startLocation: 'New Delhi',
      endLocation: 'New Delhi',
    },
    category: 'Women only',
    fitnessLevel: 'Easy',
    duration: {
      days: 14,
      nights: 13,
    },
    price: {
      amount: 1690,
      currency: 'EUR',
      unit: 'person',
    },
    groupSize: {
      min: 6,
      max: 12,
    },
    departures: ['2027-02-10', '2027-11-10'],
    heroImage: {
      src: `${AMELIA_INDIA_ASSET_BASE}/india-hero.webp`,
      alt: 'The Taj Mahal at Agra, India',
      width: 2560,
      height: 515,
    },
    cardImage: {
      src: '/assets/images/women-tours/India/india-taj-mahal-2018x841.webp',
      alt: 'A woman photographing the Taj Mahal, Agra',
      width: 2018,
      height: 841,
    },
    introduction: [
      'Fourteen days, a small group of women, and a country that takes its time to explain itself. We start in Delhi, where the old and new cities sit side by side, then follow the road to the Pink City of Jaipur, the Taj Mahal in Agra and the ghats of Varanasi.',
      'Some of the best moments are the small ones: walking Old Delhi’s lanes with young people who grew up on them, pressing a printing block into fabric beside the women of Bagru, and sitting quietly on the Ganga as the city wakes up.',
      'It’s women only, all the way. A woman from the Omaya team travels with you from Delhi to Delhi, together with an English-speaking female guide, so you can relax and simply be there. Between cities we go by road, by train to Varanasi, and on a short flight back to Delhi.',
    ],
    highlights: [
      {
        title: {
          text: 'Bagru block printing with local women',
          linkText: '',
          link: '',
        },
        image: indiaWomenHighlightImage(3, 'Block printing with local women in Bagru'),
      },
      {
        title: {
          text: 'Delhi through the eyes of Salaam Baalak Trust',
          linkText: '',
          link: '',
        },
        image: indiaWomenHighlightImage(4, 'A street walk in Old Delhi'),
      },
      {
        title: {
          text: 'Taj Mahal',
          linkText: '',
          link: '',
        },
        image: indiaWomenHighlightImage(1, 'The Taj Mahal, Agra'),
      },
      {
        title: {
          text: 'Varanasi by boat',
          linkText: '',
          link: '',
        },
        image: indiaWomenHighlightImage(2, 'The Ganga at Varanasi'),
      },
      {
        title: {
          text: 'Chand Baori stepwell',
          linkText: '',
          link: '',
        },
        image: indiaWomenHighlightImage(5, 'Chand Baori stepwell, Abhaneri'),
      },
    ],
    departureReturn: {
      departure: 'New Delhi, India',
      return: 'New Delhi, India',
    },
    included: [
      '13 nights in hotels, in a double/twin room',
      '13 breakfasts and 1 dinner (Harsoli Haveli)',
      'Domestic flight Varanasi – New Delhi, economy class',
      'Train Agra – Varanasi, AC chair car',
      'All ground transport and transfers in an air-conditioned vehicle',
      'Entry fees for all sites in the itinerary',
      'Jeeps up to Amber Fort',
      'Block-printing workshop with local women',
      'Yoga session in Jaipur',
      'Cooking demonstration with dinner at Harsoli Haveli',
      'Salaam Baalak Trust walk in Delhi',
      'Henna session',
      'E-rickshaw ride in Varanasi',
      'Two boat rides on the Ganga – the evening aarti and sunrise, life jackets included',
      'English-speaking female guide throughout',
      'Omaya Travel representative',
      '2 bottles of water (0.5 l) per person per day while travelling by road',
      'All local taxes and fees',
    ],
    notIncluded: [
      'International flights to and from New Delhi',
      'Indian visa',
      'Insurance',
      'Lunches and dinners not mentioned in the itinerary',
      'Drinks, including water, at hotels and restaurants',
      'Fees for professional camera and video equipment at sites',
      'Tips for guides, drivers and staff',
      'Personal expenses – laundry, phone, minibar, medical costs',
      'Single room supplement – EUR 415',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in New Delhi',
        description:
          "Welcome to India. We'll meet you at the airport and take you to the hotel to settle in. Later, an easy first taste of the city at Connaught Place, its colonnaded Georgian-style buildings curving around the heart of New Delhi, and the stalls of Janpath Market, piled with saris, embroidered bags and trinkets. Delhi, you'll soon see, is really seven cities, built and rebuilt over the centuries – and it wears all of them at once.",
        accommodation: 'Hotel in New Delhi',
        meals: [],
      },
      {
        day: 2,
        title: 'New Delhi',
        description:
          "Today we move through Delhi's layers, one century at a time. First, Qutub Minar – a 72.5-metre minaret raised in 1192 and still one of the tallest in the world. We pass India Gate and Rashtrapati Bhavan, the President's residence, then slow down at Gurudwara Bangla Sahib, one of Delhi's most important Sikh temples, with its holy pool, the Sarovar. We end the day at Humayun's Tomb, the Mughal garden tomb that set the style the Taj Mahal would perfect 80 years later.",
        accommodation: 'Hotel in New Delhi',
        meals: ['breakfast'],
      },
      {
        day: 3,
        title: 'Old Delhi',
        description:
          "Old Delhi is a day for all your senses. We drive past the great Jama Masjid, built by Shah Jahan, and step into Chandni Chowk: spices and dried fruit, silver jewellery, bright saris, and narrow side streets of tiny shops selling essential oils and Indian sweets. Then comes a walk you'll remember – a private tour with the Salaam Baalak Trust, led by young people who once lived on these streets themselves. For about two hours they'll take you through New Delhi Railway Station and Paharganj to one of the Trust's shelter homes, and show you the city as they know it.",
        accommodation: 'Hotel in New Delhi',
        meals: ['breakfast'],
      },
      {
        day: 4,
        title: 'New Delhi – Jaipur',
        description:
          "We leave Delhi behind and drive to Jaipur (297 km, about 4.5 hours). In 1876 the old city was painted rose pink to welcome the Prince of Wales, and the colour stayed – it's been the Pink City ever since.",
        accommodation: 'Hotel in Jaipur',
        meals: ['breakfast'],
      },
      {
        day: 5,
        title: 'Jaipur',
        description:
          "Start the day gently with a yoga session. Then we ride by jeep up to Amber Fort, where Hindu and Mughal styles meet behind high ramparts and cobbled paths, stopping at the Panna Meena Kund stepwell, the Anokhi Museum and Jagat Shiromani Temple along the way. We pass the Hawa Mahal, the Palace of Winds, whose latticed windows let the royal women watch the street without being seen, and Jal Mahal, the Water Palace. Then one of the moments this trip is built around: a block-printing workshop with local Rajasthani women. The craft came to Jaipur with the Chhipa community of Bagru, still known for its natural vegetable dyes and dabu mud-resist prints – and today the women show you how it's done, hands-on.",
        accommodation: 'Hotel in Jaipur',
        meals: ['breakfast'],
      },
      {
        day: 6,
        title: 'Jaipur',
        description:
          "Today is royal Jaipur. At the City Palace, courtyards and carved doorways lead from one palace to the next – Chandra Mahal, Mubarak Mahal, Diwan-i-Khas – and to the Govind Dev Ji Temple. Next door, Jantar Mantar is an 18th-century observatory of 19 stone instruments, including the world's largest stone sundial. Then it's time to sit back for henna, and the day ends at Harsoli Haveli with a cooking demonstration and dinner together.",
        accommodation: 'Hotel in Jaipur',
        meals: ['breakfast', 'dinner'],
      },
      {
        day: 7,
        title: 'Jaipur – Abhaneri – Agra',
        description:
          'On the road to Agra (256 km, about 5 hours), we stop in the village of Abhaneri at Chand Baori, a stepwell with 3,500 steps on 13 levels. Then on to Agra, on the banks of the Yamuna, the Mughal capital until Shah Jahan moved it to Delhi.',
        accommodation: 'Hotel in Agra',
        meals: ['breakfast'],
      },
      {
        day: 8,
        title: 'Agra – Fatehpur Sikri – Agra',
        description:
          'We start at Agra Fort, home to three generations of Mughal emperors, with its pavilions, gardens and royal audience halls. Later we drive to Fatehpur Sikri (71 km, about 2 hours), the red-sandstone city Emperor Akbar built as his capital and left after only a decade – still beautifully preserved today.',
        accommodation: 'Hotel in Agra',
        meals: ['breakfast'],
      },
      {
        day: 9,
        title: 'Agra',
        description:
          "Today is the Taj Mahal. You've probably seen it in photos a hundred times, but standing in front of it is something else – the marble, the perfect symmetry, the reason it's called \"a teardrop on the cheek of eternity\". Afterwards we visit Itmad-ud-Daula's Tomb on the Yamuna, built by Empress Nur Jahan for her father. It was the first Mughal building made entirely of marble, and its lattice screens are worth a close look.",
        accommodation: 'Hotel in Agra',
        meals: ['breakfast'],
      },
      {
        day: 10,
        title: 'Agra – Varanasi',
        description:
          'An early start: we take the Vande Bharat Express to Varanasi (06:00–13:00, AC chair car). Varanasi, on the banks of the Ganga, is one of the oldest continuously inhabited cities in the world, a place of pilgrimage for Hindus and the home of finely woven Banarasi saris. Its spirit tends to stay with you long after you leave.',
        accommodation: 'Hotel in Varanasi',
        meals: ['breakfast'],
      },
      {
        day: 11,
        title: 'Varanasi',
        description:
          "A day close to the river. Varanasi's 88 ghats – the steps leading down to the Ganga – are where the city bathes and prays; two are used only for cremations. We visit Kashi Vishwanath Temple, dedicated to Lord Shiva and built by the Queen of Indore, and hop on an e-rickshaw to weave through the narrow lanes near the ghats, busy with people and the occasional cow. In the evening we head out by boat to watch the aarti, the ceremony that closes the day, from the water.",
        accommodation: 'Hotel in Varanasi',
        meals: ['breakfast'],
      },
      {
        day: 12,
        title: 'Varanasi – Sarnath',
        description:
          "Set your alarm – we're back on the river at dawn. As the sun rises over the city, people come down to the ghats to bathe, pray, greet the sun or simply open their stalls for the day. Later we go to Sarnath, about 10 km away, where the Buddha gave his first sermon. We walk among the ruins of stupas and monasteries from Emperor Ashoka's time, see Chaukhandi Stupa, where the Buddha met the five ascetics who became his first disciples, and visit the Sarnath Museum, home to the Lion Capital that became India's national emblem.",
        accommodation: 'Hotel in Varanasi',
        meals: ['breakfast'],
      },
      {
        day: 13,
        title: 'Varanasi – New Delhi',
        description:
          'We fly back to New Delhi (IndiGo, 12:20–13:45) for a final night together in the city.',
        accommodation: 'Hotel in New Delhi',
        meals: ['breakfast'],
      },
      {
        day: 14,
        title: 'Departure',
        description:
          "Time to say goodbye. We'll take you to the airport for your flight home – hopefully a little more curious than when you arrived.",
        accommodation: null,
        meals: ['breakfast'],
      },
    ],
    gallery: INDIA_WOMEN_GALLERY,
    faq: {
      heading: CLASSIC_TOUR_FAQ_HEADING,
      intro: CLASSIC_TOUR_FAQ_INTRO,
      items: [
        {
          question: 'What makes this a women-only tour, and who will be leading the group?',
          answer: [
            'This tour is designed only for women, creating a relaxed, supportive atmosphere where you can travel freely and connect with like-minded women along the way. A woman from the Omaya Travel team meets you in Delhi and stays with the group throughout the trip, so you have female support at every stage.',
            "On the ground, an English-speaking female guide travels with the group for the whole tour, from Delhi to Delhi, including Varanasi. Local drivers may be men. They're experienced professionals, but they're not part of the Omaya team.",
            'Not sure if this is the right fit for you? Our team is happy to talk it through and help you find the best tour for your trip.',
          ],
        },
        {
          question: 'Can I bring my son/partner/male family member?',
          answer: [
            "This tour is reserved for women only, so male travellers, including partners and family members, can't join, regardless of age or relationship to the traveller.",
          ],
        },
        {
          question: 'Is this tour suitable for solo women travellers?',
          answer: [
            "Yes, many women join solo. You'll be part of a small, supportive all-female group. You can share a twin room with two separate beds with another traveller (matched by Omaya Travel) and pay the normal twin-sharing price, or book a private room with the single supplement (EUR 415). Single rooms are limited on each departure, so it's best to book early if you'd like one.",
          ],
        },
        {
          question: 'How physically demanding is the tour?',
          answer: [
            'The pace is light. Expect walking at monuments, markets and the ghats, a few early mornings and some long drives.',
          ],
        },
        {
          question: 'How do we travel between cities?',
          answer: [
            'By air-conditioned vehicle on the road days (Delhi to Jaipur is about 4.5 hours, Jaipur to Agra about 5 hours with a stop in Abhaneri). From Agra to Varanasi we take the Vande Bharat Express train, and from Varanasi we fly back to Delhi.',
          ],
        },
        {
          question: 'Which meals are included?',
          answer: [
            'Breakfast every day and one dinner, at Harsoli Haveli in Jaipur after the cooking demonstration. All other meals are free for you to choose.',
          ],
        },
        {
          question: 'Can I add the optional activities?',
          answer: [
            'Yes. The Birla Temple visit, the Bollywood dance class in Jaipur and the yoga session facing the Taj in Agra can be added at an extra cost.',
          ],
        },
        {
          question: 'Do I need a visa for India?',
          answer: [
            "Yes, foreign nationals need a tourist visa to enter India. We'll also need your full passport details to book the train and the flight. Train bookings in India open 120 days before travel, so please send them early.",
          ],
        },
        {
          question: 'Do I need travel insurance?',
          answer: ['We strongly recommend it for travel to India.'],
        },
        {
          question: 'Do I need any vaccines?',
          answer: [
            "No vaccines are required to enter India, unless you're arriving from a country with a risk of yellow fever, in which case you'll need a yellow fever certificate. Hepatitis A and typhoid are commonly recommended, and it's worth checking your routine vaccines are up to date. Please speak to your doctor or a travel clinic 6–8 weeks before you go.",
          ],
        },
        {
          question: 'Is India safe for women travellers?',
          answer: [
            "You'll travel as a group, with a female guide and a woman from the Omaya team with you the whole way, and every transfer is arranged. As anywhere busy, keep valuables close in crowded markets, stations and temples. You may get curious looks or requests for photos; it's fine to politely say no. Modest clothing helps you feel more comfortable and is respectful at religious sites.",
          ],
        },
        {
          question: 'What should I pack?',
          answer: [],
          bullets: [
            "Light, breathable clothes that cover shoulders and knees, plus a scarf – you'll need to cover your head at the Sikh temple and it's handy at other religious sites",
            'A warm layer or light jacket for early mornings and evenings, especially the dawn boat ride in Varanasi',
            "Comfortable walking shoes that are easy to slip off – you'll take them off at temples",
            'Sun hat, sunglasses and sunscreen',
            'Insect repellent',
            'Hand sanitiser and tissues',
            "A face mask if you're sensitive to dust or city air",
            'Any personal medication, plus basic remedies for an upset stomach',
            'A plug adapter and a power bank',
          ],
        },
        {
          question: 'Is the tap water drinkable?',
          answer: [
            "No, please don't drink tap water in India. Stick to bottled or filtered water, including for brushing your teeth, and avoid ice unless you're sure it's made from safe water. Two bottles of water per person per day are included during our drives.",
          ],
        },
        {
          question: 'What kind of power sockets are used in India?',
          answer: [
            "India uses type C, D and M sockets, at 230 V and 50 Hz. Travellers from the US and UK will need an adapter. Scandinavian plugs (type C) usually fit, but larger type F plugs may not, so a universal adapter is the safest choice. If your devices only run on 110 V, you'll also need a converter.",
          ],
        },
        {
          question: 'What currency is used, and can I pay by card?',
          answer: [
            'The currency is the Indian rupee (INR). Cards are accepted in hotels, restaurants and larger shops, and ATMs are easy to find in the cities. Carry some cash for markets, small purchases and tips.',
          ],
        },
        {
          question: 'Should I tip?',
          answer: [
            "Tipping is customary in India and isn't included in the tour price. It's usual to tip guides, drivers and hotel and restaurant staff. Your Omaya tour leader will let you know how much is usual and when.",
          ],
        },
        {
          question: 'What language is spoken?',
          answer: [
            'Hindi is the most widely spoken language in the north, and English is common in hotels, restaurants and tourist areas. Your guide speaks English throughout the tour.',
          ],
        },
        {
          question: 'Why do we go up to Amber Fort by jeep?',
          answer: [
            'We believe animals should be treated with respect and never forced into unnatural behaviour for tourism. Our partners in India share this view, so we skip animal rides.',
          ],
        },
        {
          question: 'What time can I check in and out of the hotels?',
          answer: [
            'Check-in is from 14:00 and check-out by 12:00. Early check-in or late check-out depends on availability on the day.',
          ],
        },
        {
          question: 'Can I smoke or vape in India?',
          answer: [
            "Smoking is banned in hotels, restaurants and public areas, and allowed only in designated rooms. E-cigarettes are banned in India, so please don't pack them.",
          ],
        },
      ],
    },
    enquiry: {
      enabled: true,
      cta: 'Check Availability',
    },
    seo: {
      title: 'Women-Only India Tour: Delhi, Jaipur, Agra & Varanasi',
      description:
        "A 14-day women-only tour of North India: the Taj Mahal, Jaipur's forts, Varanasi's Ganga aarti and block printing with Rajasthani women.",
    },
    source: {
      legacyUrl: 'https://omayatravel.com/tour-item/women-only-tour-india/',
    },
  },
  {
    id: 'women-only-tour-namibia',
    slug: 'women-only-tour-namibia',
    title: 'Namibia: From the Cederberg to Etosha | Women only',
    destination: {
      country: 'Namibia',
      region:
        'Cape Town, Cederberg, Orange River, Fish River Canyon, Keetmanshoop, Sossusvlei, Swakopmund, Spitzkoppe, Erongo, Etosha, Windhoek',
      startLocation: 'Cape Town',
      endLocation: 'Windhoek',
    },
    category: 'Women only',
    fitnessLevel: 'Easy',
    duration: {
      days: 12,
      nights: 11,
    },
    price: {
      amount: 3380,
      currency: 'EUR',
      unit: 'person',
    },
    groupSize: {
      min: 6,
      max: 12,
    },
    departures: ['2027-06-23', '2027-09-29'],
    heroImage: {
      src: `${NAMIBIA_WOMEN_ASSET_BASE}/Fish_River_Canyon_hero.webp`,
      alt: 'The Fish River Canyon, Namibia',
      width: 2576,
      height: 1449,
    },
    cardImage: {
      src: `${NAMIBIA_WOMEN_ASSET_BASE}/Sossusvlei_dune-card.webp`,
      alt: 'A red dune at Sossusvlei, Namibia',
      width: 1717,
      height: 2576,
    },
    introduction: [
      'Twelve days, two countries, and a landscape that keeps changing outside the window. We start in the mountains of South Africa’s Western Cape and cross into Namibia, where the scale of things shifts – the Fish River Canyon, one of the largest on earth; the red dunes of the Namib at first light; the cool Atlantic air of Swakopmund. Further north, granite peaks hold rock art painted thousands of years ago, and the trip ends at the waterholes of Etosha, where you sit quietly and let the animals come to you.',
    ],
    highlights: [
      {
        title: { text: 'Fish River Canyon', linkText: '', link: '' },
        image: namibiaWomenHighlightImage('Fish_River_Canyon2', 'The Fish River Canyon'),
      },
      {
        title: { text: 'Deadvlei & Dune 45', linkText: '', link: '' },
        image: namibiaWomenHighlightImage('Dune_45', 'Dune 45 in the Namib'),
      },
      {
        title: { text: 'Swakopmund', linkText: '', link: '' },
        image: namibiaWomenHighlightImage('Swakopmund', 'Swakopmund on the Atlantic coast'),
      },
      {
        title: { text: 'Spitzkoppe', linkText: '', link: '' },
        image: namibiaWomenHighlightImage('Spitzkoppe2', 'The granite peaks of Spitzkoppe'),
      },
      {
        title: { text: 'Etosha National Park', linkText: '', link: '' },
        image: namibiaWomenHighlightImage('Etosha', 'Wildlife in Etosha National Park'),
      },
    ],
    departureReturn: {
      departure: 'Cape Town, South Africa',
      return: 'Windhoek, Namibia',
    },
    included: [
      'Transport in a 20-seater Toyota Coaster with driver and guide',
      'Fuel, tolls and transport permits',
      'Accommodation and meals as listed',
      'Fish River Canyon rim walk',
      'Guided desert walk with a local expert',
      'Guided Spitzkoppe walk',
      'Full-day game drive in Etosha National Park',
      'Omaya Travel representative',
    ],
    notIncluded: [
      'International flights and airport taxes',
      'Visas',
      'Porterage',
      'Tips',
      'Meals not listed above',
      'Optional activities and personal expenses',
      'Single room supplement – EUR 450',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Cape Town',
        description:
          'Welcome to Cape Town. Your Omaya representative meets you on arrival, and the rest of the day is yours – time to land, unpack and settle in before the road north begins.',
        accommodation: 'Cape Town',
        meals: [],
      },
      {
        day: 2,
        title: 'Cape Town – Cederberg',
        description:
          'We leave the city behind and head north to Citrusdal, where the Cederberg begins. It’s a quiet mountain wilderness – orange rock formations, San rock art, rooibos farms and wide, open valleys. Tonight we stay at Marcuskraal, with a pool to cool off in and a braai to gather around.',
        accommodation: 'Hotel in Cederberg',
        meals: ['dinner'],
      },
      {
        day: 3,
        title: 'Into Namibia – Orange River',
        description:
          'Today we cross into Namibia. We stop at the Orange River, South Africa’s longest, which traces part of the border between the two countries. The afternoon is free – nowhere to be but by the water.',
        accommodation: 'Lodge with air-conditioned en-suite cabanas',
        meals: ['breakfast', 'dinner'],
      },
      {
        day: 4,
        title: 'Fish River Canyon – Keetmanshoop',
        description:
          'We walk the rim of the Fish River Canyon, Africa’s largest – up to 160 km long and 550 m deep. It’s the kind of scale that’s hard to take in at once. Afterwards we continue to Keetmanshoop, a small town shaped by German colonial architecture.',
        accommodation: 'Guesthouse',
        meals: ['breakfast', 'dinner'],
      },
      {
        day: 5,
        title: 'Quiver Tree Forest & Giant’s Playground – Sesriem',
        description:
          'Two strange landscapes in one morning: the Quiver Tree Forest, and the Giant’s Playground – a maze of huge dolerite boulders that look as if someone stacked them by hand. Then we drive on to Sesriem, the gateway to the dunes.',
        accommodation: 'Desert Camp, 5 km from the Sossusvlei gate',
        meals: ['breakfast', 'dinner'],
      },
      {
        day: 6,
        title: 'Dune 45, Deadvlei & Sesriem Canyon',
        description:
          'A whole day in the Namib. We begin at Dune 45, often called the most photographed dune in the world. A 4x4 shuttle carries us on to Deadvlei, a white clay pan where blackened acacia trees have stood among the red dunes for around 900 years. We end in Sesriem Canyon, a narrow gorge the Tsauchab River carved through the rock.',
        accommodation: 'Desert Camp',
        meals: ['breakfast', 'dinner'],
      },
      {
        day: 7,
        title: 'Desert walk – Tropic of Capricorn – Swakopmund',
        description:
          'A local expert takes us walking into the desert and shows us how to read it. We cross the Tropic of Capricorn and arrive in Swakopmund, where the desert runs straight into the Atlantic – a relaxed seaside town of German colonial buildings, cafés and cool coastal air.',
        accommodation: 'Hotel at Swakopmund',
        meals: ['breakfast'],
      },
      {
        day: 8,
        title: 'Swakopmund at leisure',
        description:
          'A day that’s entirely yours. Wander the town at your own pace, or choose something more adventurous – quad biking, sandboarding, or a scenic flight over the dunes and the coast.',
        accommodation: 'Hotel at Swakopmund',
        meals: ['breakfast'],
      },
      {
        day: 9,
        title: 'Spitzkoppe – Erongo Mountains',
        description:
          'We walk with a guide at Spitzkoppe, a cluster of bald granite peaks and one of Namibia’s most recognisable landmarks, where ancient rock paintings still mark the stone. Then on to the Erongo region, where we stay among palm and sycamore trees beside a waterhole.',
        accommodation: 'Lodge',
        meals: ['breakfast', 'dinner'],
      },
      {
        day: 10,
        title: 'Towards Etosha',
        description:
          'We drive north to the edge of Etosha National Park. Tonight we sleep in a mopane forest, just outside the Andersson Gate.',
        accommodation: 'Lodge',
        meals: ['breakfast', 'dinner'],
      },
      {
        day: 11,
        title: 'Etosha National Park',
        description:
          'A full day of game drives in Etosha – home to lions, elephants, giraffes, white and black rhinos and many kinds of antelope. In the evening, sit by Okaukuejo’s floodlit waterhole and wait quietly to see who comes to drink.',
        accommodation: 'Safari lodge',
        meals: ['breakfast', 'dinner'],
      },
      {
        day: 12,
        title: 'Windhoek – Departure',
        description:
          'After a last breakfast together, we drive to Windhoek, where our journey ends. Please book your flight home from Windhoek for the late afternoon.',
        accommodation: null,
        meals: ['breakfast'],
      },
    ],
    gallery: NAMIBIA_WOMEN_GALLERY,
    faq: {
      heading: CLASSIC_TOUR_FAQ_HEADING,
      intro: CLASSIC_TOUR_FAQ_INTRO,
      items: [
        {
          question: 'What makes this a women-only tour, and who will be leading the group?',
          answer: [
            'This tour is designed only for women, creating a relaxed, supportive atmosphere where you can travel freely and connect with like-minded women along the way. A woman from the Omaya Travel team meets you in Cape Town and stays with the group throughout the trip, so you have female support at every stage.',
            'On the ground, the group travels with a local driver and guide, who may be men. They’re experienced professionals, but they’re not part of the Omaya team.',
            'Not sure if this is the right fit for you? Our team is happy to talk it through and help you find the best tour for your trip.',
          ],
        },
        {
          question: 'Can I bring my son/partner/male family member?',
          answer: [
            'This tour is reserved for women only, so male travellers, including partners and family members, can’t join, regardless of age or relationship to the traveller.',
          ],
        },
        {
          question: 'Is this tour suitable for solo women travellers?',
          answer: [
            'Yes, many women join solo. You’ll be part of a small, supportive all-female group. You can share a room with another traveller (matched by Omaya Travel) or book a private room with the single supplement. Single rooms are limited on each departure, so it’s best to book early if you’d like one.',
          ],
        },
        {
          question: 'Where does the tour start and end?',
          answer: [
            'The tour starts in Cape Town and ends in Windhoek. A woman from the Omaya team meets you on arrival in Cape Town, and the airport transfer and first night’s hotel are included. On the last day we reach Windhoek after breakfast, so please book your departing flight for the late afternoon.',
          ],
        },
        {
          question: 'How big is the group?',
          answer: ['Up to 12 women.'],
        },
        {
          question: 'How do we travel?',
          answer: [
            'In a 20-seater Toyota Coaster with a driver and guide, so there is plenty of space for the group.',
          ],
        },
        {
          question: 'What kind of accommodation is it?',
          answer: [
            'Guesthouses, lodges, desert camps, a town hotel in Swakopmund and a bush chalet in Etosha. It’s not a camping tour, so you won’t need to put up tents.',
          ],
        },
        {
          question: 'Which meals are included?',
          answer: [
            'Breakfast every day and dinner on most nights. In Swakopmund only breakfast is included, so you can choose where to eat in town. Lunches are not included.',
          ],
        },
        {
          question: 'What can I do on the free day in Swakopmund?',
          answer: [
            'You can explore the town’s cafés and museums or choose optional activities such as quad biking, sandboarding or a scenic flight over the dunes and coast. Optional activities are paid locally.',
          ],
        },
        {
          question: 'What should I pack?',
          answer: [
            'Bring a soft-sided bag of up to 20 kg. You’ll also need a hat, sunglasses, sunscreen, comfortable walking shoes and a warm layer for cool mornings and evenings. Namibia uses Type D, M and G plugs, and South Africa uses Type M and N.',
          ],
        },
        {
          question: 'What’s the weather like?',
          answer: [
            'Namibia is dry and sunny. Summer days reach around 30°C, while winter nights can drop to around 5°C. The coast around Swakopmund is cooler and often foggy.',
          ],
        },
        {
          question: 'Do I need a visa?',
          answer: [
            'Visa requirements depend on your nationality, for both South Africa and Namibia. Please check with the embassy or a visa service before you travel. Visas are not included in the tour price.',
          ],
        },
        {
          question: 'Is travel insurance required?',
          answer: ['Yes. Travel and medical insurance is compulsory for this tour.'],
        },
        {
          question: 'What about money and tipping?',
          answer: [
            'Namibia uses the Namibian dollar (N$). Cards are widely accepted and ATMs are easy to find, but American Express and Diners Club are not accepted. Tipping is customary at around 10–15% in restaurants.',
          ],
        },
      ],
    },
    enquiry: {
      enabled: true,
      cta: 'Check Availability',
    },
    seo: {
      title: 'Namibia Small Group Tour: Cape Town to Etosha | Omaya Travel',
      description:
        '12-day small group tour from Cape Town to Windhoek: Fish River Canyon, Sossusvlei, Swakopmund, Spitzkoppe and Etosha. Up to 12 travellers.',
    },
    source: {
      legacyUrl: 'https://omayatravel.com/tour-item/women-only-tour-namibia/',
    },
  },
];

export function findTourBySlug(
  slug: string | null | undefined,
  siteId: 'omaya' | 'amelia' = 'omaya',
): TourDetailContent | undefined {
  if (siteId === 'amelia' && slug === 'kyrgyzstan-tour') {
    return createAmeliaKyrgyzstanTour();
  }

  if (siteId === 'amelia' && slug === 'morocco-tour') {
    return createAmeliaMoroccoTour();
  }

  if (siteId === 'amelia' && slug === 'india-tour') {
    return createAmeliaIndiaTour();
  }

  if (siteId === 'amelia' && slug === 'saudi-arabia-tour') {
    return createAmeliaSaudiArabiaTour();
  }

  if (siteId === 'amelia' && slug === 'namibia-tour') {
    return createAmeliaNamibiaTour();
  }

  if (siteId === 'amelia' && slug === 'armenia-tour') {
    return createAmeliaArmeniaTour();
  }

  if (siteId === 'amelia' && slug === 'peru-tour') {
    return createAmeliaPeruTour();
  }

  if (siteId === 'amelia' && slug === 'istanbul-tour') {
    return createAmeliaIstanbulTour();
  }

  if (siteId === 'amelia' && slug === 'morocco-short-tour') {
    return createAmeliaMoroccoShortTour();
  }

  if (siteId === 'amelia' && slug === 'cyprus-tour') {
    return createAmeliaCyprusTour();
  }

  if (siteId === 'amelia' && slug === 'mozambique-tour') {
    return createAmeliaMozambiqueTour();
  }

  if (siteId === 'amelia' && slug === 'uzbekistan-tour') {
    return createAmeliaUzbekistanTour();
  }

  if (siteId === 'amelia' && slug === 'japan-tour') {
    return createAmeliaJapanTour();
  }

  if (slug === MOROCCO_WOMEN_ONLY_TOUR_SLUG) {
    return createMoroccoWomenOnlyTour();
  }

  if (slug === MOROCCO_SOLO_TRAVELLERS_TOUR_SLUG) {
    return createMoroccoSoloTravellersTour();
  }

  return TOUR_DETAIL_CONTENT.find((tour) => tour.slug === slug);
}

function createAmeliaKyrgyzstanTour(): TourDetailContent | undefined {
  const kyrgyzstanTour = TOUR_DETAIL_CONTENT.find((tour) => tour.slug === 'kyrgyzstan-tour');

  if (!kyrgyzstanTour) {
    return undefined;
  }

  return {
    ...kyrgyzstanTour,
    id: 'amelia-kyrgyzstan-tour',
    title: 'Киргистан - юрти, коне и високи планини',
    destination: {
      country: 'Киргистан',
      region: 'Сон-Кул, Исък-Кул и Тяншан',
      startLocation: 'Бишкек',
      endLocation: 'Бишкек',
    },
    departureReturn: {
      departure: 'Бишкек',
      return: 'Бишкек',
    },
    category: 'Само за жени',
    duration: {
      days: 10,
      nights: 9,
    },
    price: {
      currency: 'EUR',
      amount: 1420,
      unit: 'човек',
    },
    groupSize: {
      min: 10,
      max: 16,
    },
    departures: [
      { date: '2027-06-23', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-07-14', ageGroupLabel: 'Група 40-65 г.' },
    ],
    departuresNote:
      'Организираме всяко пътуване в две дати, за да пътувате с жени на сходна възраст и в сходен етап от живота.',
    introduction: [
      'Представи си, че се събуждаш в юрта на 3000 метра надморска височина.',
      'Навън няма градски шум, няма трафик, няма Wi-Fi. Само тюркоазените води на Сон-Кул, заобиколени от безкрайни високопланински пасища, заснежени върхове, които се издигат над хоризонта, и коне, които препускат свободно из степите.',
      'Това не е сцена от филм. Това е само един от моментите по време на пътуването ни в Киргизстан, които ще останат с вас дълго. Присъединете се към нас за 10 дни, изпълнени с подобни моменти - от конни преходи през високопланинските пасища и нощувки в юрти до срещи с местни семейства, горещи извори дълбоко в планината и пътища през едни от най-впечатляващите пейзажи на Централна Азия.',
      'Това пътуване е за теб, ако жадуваш да усетиш свободата на безкрайните степи, уютът на юртата високо в планината ти звучи по-привлекателно от поредния хотел, и искаш да забавиш темпото, да оставиш телефона и просто да видиш докъде стига хоризонтът.',
    ],
    highlights: [
      {
        title: { text: 'Езерото Сон-Кул - живот на 3000 метра', linkText: '', link: '' },
        image: kyrgyzstanTour.highlights[0]?.image ?? kyrgyzstanTour.heroImage,
      },
      {
        title: { text: 'Лов с орли', linkText: '', link: '' },
        image: kyrgyzstanTour.highlights[1]?.image ?? kyrgyzstanTour.heroImage,
      },
      {
        title: { text: 'С коне през Тяншан', linkText: '', link: '' },
        image: kyrgyzstanTour.highlights[2]?.image ?? kyrgyzstanTour.heroImage,
      },
      {
        title: { text: 'Алтън Арашан', linkText: '', link: '' },
        image: kyrgyzstanTour.highlights[3]?.image ?? kyrgyzstanTour.heroImage,
      },
      {
        title: { text: 'Сказка - каньонът от приказките', linkText: '', link: '' },
        image: {
          src: '/assets/images/amelia/tours/kyrgyzstan/skazka.webp',
          alt: 'Каньонът Сказка в Киргизстан',
          width: 231,
          height: 150,
        },
      },
    ],
    included: [
      'Нощувки в хотели, къщи за гости и юрти според описанието',
      'Всички активности, посочени в програмата',
      'Входни такси за включените обекти',
      'Транспорт по време на пътуването',
      'Местен англоговорящ гид',
      'Хранене според описанието на програмата',
      'Представител на Amelia Travel',
      'Медицинска застраховка',
    ],
    notIncluded: [
      'Самолетни билети',
      'Хранене, което не е изрично посочено в програмата',
      'Доплащане за единична стая - 100 EUR (важи само за настаняването в хотела в Бишкек, за юртите и къщите за гости е задължително споделянето на стая)',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Пристигане в Бишкек',
        description:
          'Пътуването ни започва в Бишкек - спокойната и зелена столица на Киргизстан. След пристигането ще се срещнем с местния ни гид, ще имаме свободно време за разходка, а вечерта ще се съберем на вечеря и традиционен фолклорен концерт.',
        descriptionHighlights: [{ term: 'Бишкек' }, { term: 'традиционен фолклорен концерт' }],
        accommodation: '3* хотел в Бишкек (двойна стая)',
        meals: ['вечеря'],
      },
      {
        day: 2,
        title: 'Ала Арча и Бишкек',
        description:
          'Цял ден, който съчетава планинската природа около Бишкек с живота и историята на столицата. Сутринта се отправяме към националния парк Ала Арча – впечатляваща планинска клисура с ледникови реки и борови гори, само на час от Бишкек. След това се връщаме в столицата за следобедна обиколка из широките булеварди от съветската епоха, оживените пазари и знаковите паметници на града.',
        descriptionHighlights: [{ term: 'Ала Арча' }],
        accommodation: '3* хотел в Бишкек (двойна стая)',
        meals: ['закуска', 'обяд'],
      },
      {
        day: 3,
        title: 'Бишкек - Кочкор - Сон-Кул',
        description:
          'Днес оставяме града зад гърба си и поемаме на юг към високите планини, където пейзажът постепенно се променя. Спираме за обяд в малкото градче Кочкор – първата ни среща с живота в провинциален Киргизстан, а след това пътят се изкачва стръмно към Сон-Кул – огромно алпийско езеро на над 3000 метра надморска височина, обградено от открити пасища и летни лагери на номадски общности. Вечерята и първата ни нощувка в традиционен юртов лагер ни очакват.',
        descriptionHighlights: [
          { term: 'Сон-Кул', href: 'https://ameliatravel.bg/ezeroto-song-kul-kirgistan/' },
        ],
        accommodation: 'Лагер с юрти (до 4 души в юрта)',
        meals: ['закуска', 'обяд', 'вечеря'],
      },
      {
        day: 4,
        title: 'Цял ден край Сон-Кул',
        description:
          'След закуска се качваме на конете и се отправяме на двучасова езда през високопланинските пасища около Сон-Кул. Следобедът е свободен за разходка край езерото, изкачване по околните хълмове или почивка в лагера.',
        descriptionHighlights: [{ term: 'двучасова езда през високопланинските пасища' }],
        accommodation: 'Лагер с юрти (до 4 души в юрта)',
        meals: ['закуска', 'обяд', 'вечеря'],
      },
      {
        day: 5,
        title: 'Сон-Кул - Кочкор - Боконбаево',
        description:
          'След спускането от Сон-Кул ни очаква едно от най-интересните и практични преживявания по време на пътуването – демонстрация на изграждане на юрта. Стъпка по стъпка ще научим как се изграждат тези забележителни преносими домове. Обядваме в дома на местно семейство в Кочкор, а след това продължаваме на изток покрай южния бряг на Исък-Кул към село Боконбаево, където ни очаква вечеря в юртов лагер.',
        descriptionHighlights: [{ term: 'демонстрация на изграждане на юрта' }],
        accommodation: 'Лагер с юрти (до 4 души в юрта)',
        meals: ['закуска', 'обяд', 'вечеря'],
      },
      {
        day: 6,
        title: 'Лов с орли - каньона Сказка - Барскоон - Каракол',
        description:
          'Един от най-впечатляващите дни от пътуването. Сутринта започваме с демонстрация на лов с орли – рядка среща с една от най-древните живи традиции на Централна Азия. След това се отправяме към каньона Сказка, където изваяни от вятъра червени скали се извисяват край брега на езерото. Пътят продължава през зелената долина Барскоон до Каракол – най-големия град в източната част на страната. Там ни очакват обиколка на града с Дунганската джамия и дървената църква „Света Троица“, обяд в дома на местно семейство и вечеря в ресторант.',
        descriptionHighlights: [
          { term: 'демонстрация на лов с орли' },
          { term: 'Дунганската джамия' },
          {
            term: 'дървената църква „Света Троица“',
            href: 'https://en.wikipedia.org/wiki/Holy_Trinity_Church,_Karakol',
          },
        ],
        accommodation: 'Хотел или къща за гости в Каракол (двойна стая)',
        meals: ['закуска', 'обяд', 'вечеря'],
      },
      {
        day: 7,
        title: 'Горещите извори на Алтън Арашан',
        description:
          'Бягство за една нощ в едно от най-спокойните кътчета на Киргизстан. Пътеката към Алтън Арашан се вие през гори и речна долина, водейки ви до уединена къща за гости, където от земята извират естествени горещи извори. След дните, прекарани в езда и преходи, потапянето в топлите термални води, сред тишината на планината, е напълно заслужена награда.',
        descriptionHighlights: [{ term: 'Алтън Арашан' }],
        accommodation: 'Лагер с юрти или къща за гости (до 4 души в юрта)',
        meals: ['закуска', 'обяд', 'вечеря'],
      },
      {
        day: 8,
        title: 'Алтън Арашан - Чолпон-Ата',
        description:
          'Слизаме от планината и днес достигаме северния бряг на Исък-Кул – едно от най-големите високопланински езера в света. Чолпон-Ата е основният курортен град на брега, а следобедът прекарваме между плажа и впечатляващия музей на открито с древни петроглифи, където хиляди скални гравюри разказват за хората, живели тук много преди появата на юртите. Обядът и вечерята са включени.',
        descriptionHighlights: [{ term: 'музей на открито с древни петроглифи' }],
        accommodation: 'Къща за гости',
        meals: ['закуска', 'обяд', 'вечеря'],
      },
      {
        day: 9,
        title: 'Чолпон-Ата - Бурана - Бишкек',
        description:
          'Последният ден ни предлага две заключителни срещи с многопластовата история и живата култура на Киргизстан. Спираме при кулата Бурана – самотно минаре от XI век, извисяващо се над долината Чу, а след това ще имаме възможност да видим Кок-бору – древна и вълнуваща конна игра, която е важна част от киргизката култура и идентичност. Обядваме в дома на местно семейство, а след това пътят ни отвежда обратно към Бишкек за последната ни нощувка.',
        descriptionHighlights: [
          { term: 'кулата Бурана' },
          {
            term: 'да видим Кок-бору – древна и вълнуваща конна игра',
            href: 'https://ich.unesco.org/en/RL/kok-boru-traditional-horse-game-01294',
          },
        ],
        accommodation: '3* хотел в Бишкек (двойна стая)',
        meals: ['закуска', 'обяд'],
      },
      {
        day: 10,
        title: 'Отпътуване от Бишкек',
        description: 'След закуска трансфер до летището за обратния полет.',
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    faq: {
      heading: 'Често задавани въпроси',
      intro: 'Практична информация за пътуването в Киргизстан.',
      items: [
        {
          question: 'Какво прави това пътуване „само за жени“ и кой ще води групата?',
          answer: [
            'За нас разликата е преди всичко в атмосферата. Някои идват сами, други с приятелка, а след няколко дни вече сме компания от жени с общи интереси, избрали да преживеят точно тази дестинация заедно.',
            'Има неща, които друга жена разбира без обяснение - че си уморена, че днес просто искаш да си починеш в свободния следобед, че ти се говори за неща, които може би не би споделила в смесена група. И че, разбира се, ти трябва поне една свястна снимка.',
            'От София тръгвате заедно с представителка на Amelia Travel, а в Киргизстан към групата се присъединява местна екскурзоводка, която познава страната отвъд туристическите маршрути.',
            'Единственото изключение са шофьорите на местния транспорт, които може да са мъже. Те са опитни и проверени професионалисти, но не са част от екипа, с който прекарвате дните си.',
            'Ако не си сигурна дали това е твоето пътуване, пиши ни. Ще го обсъдим.',
          ],
        },
        {
          question: 'На каква възраст са жените в групата?',
          answer: [
            'Между 20 и 65 години. За да пътуваш с жени на сходна възраст и в сходен етап от живота, всяко пътуване предлагаме в две дати - за групи 20-45 г. и 40-65 г.',
          ],
        },
        {
          question: 'Нужна ли е виза за Киргизстан?',
          answer: [
            'За български граждани не е необходима виза за туристически престой до 60 дни. Необходимо е да пътувате с валиден паспорт.',
          ],
        },
        {
          question: 'Какъв е размерът на групата?',
          answer: [
            'Пътуването е организирано за малки групи до 16 души. Това ни позволява да се движим по-лесно и да имаме по-непосредствен контакт с местните хора и местата, които посещаваме.',
          ],
        },
        {
          question: 'Трябва ли да имам опит с конна езда?',
          answer: [
            'Не. Конната езда край Сон-Кул е подходяща и за хора без предишен опит. Местните водачи ще ни дадат необходимите инструкции преди началото.',
          ],
        },
        {
          question: 'Колко физически натоварващо е пътуването?',
          answer: [
            'Това е активно пътуване, но не е експедиция. Програмата включва ходене пеша, конна езда и време във високопланински райони.',
            'Важно е да ни уведомите предварително, ако имате ограничена подвижност, затруднения при ходене или други здравословни състояния, които могат да повлияят на участието ви.',
          ],
        },
        {
          question: 'Трябва ли ми адаптер за контактите?',
          answer: [
            'Не. В Киргизстан напрежението е 220 V, а контактите са същите като в България, така че си носиш обичайните зарядни. В юртите и по-отдалечените места токът може да бъде ограничен или липсва през част от деня, затова вземи външна батерия.',
          ],
        },
        {
          question: 'Може ли да се пие вода от чешмата?',
          answer: [
            'Не го препоръчваме. Пий бутилирана или преварена вода. На преходи и екскурзии носи бутилка за многократна употреба и я пълни от бутилирана или преварена вода.',
          ],
        },
        {
          question: 'Каква храна да очаквам и съобразявате ли се с хранителни режими?',
          answer: [
            'Киргизката кухня е изградена върху месо, тесто и мляко. Традиционни ястия са лагман (фиде със зеленчуци и месо), плов, манты, самса и бешбармак. Хлябът е пресен и вкусен, а към чая ще получаваш конфитюри, мед, ядки и кисело мляко. Ако искаш да опиташ, има и кумис, ферментирало кобилешко мляко, който е специфичен на вкус.',
            'Храненето е включено според програмата, а всичко, което не е изрично посочено, е за твоя сметка. Съобразяваме се с хранителни режими и алергии: вегетарианските варианти (супи, салати, тестени изделия, яйца) се намират, но изборът е по-малък, особено в юртите и селата. За вегани и хора с алергии е по-трудно, затова ни кажи при записването и ще го уточним с местния партньор.',
          ],
        },
        {
          question: 'Пари, карти и бакшиши?',
          answer: [
            'Местната валута е сомът. Най-удобно е да носиш евро или долари в брой (чисти банкноти, без повреди) и да ги обмениш в Бишкек, Каракол или друг по-голям град. Картите се приемат в хотели, ресторанти и магазини в големите градове, но в селата, юртите и на пазарите ти трябват пари в брой. Банкомати има в градовете, но не разчитай на тях в планината, затова изтегли или обмени достатъчно, преди да тръгнеш към юртите.',
            'Бакшишите не са задължителни, но се ценят. В ресторантите остави около 10%, ако сервизът не е включен, а за местния гид и шофьора остави по преценка в края на пътуването, ако си доволна от услугата.',
          ],
        },
        {
          question: 'Какво да облека?',
          answer: [
            'През лятото дните са топли, но вечер и на височина (например при юртите) е доста студено, понякога близо до нулата. Обличай се на пластове:',
          ],
          bullets: [
            'удобни, здрави обувки за ходене и за неравен терен;',
            'топъл полар и леко непромокаемо яке, защото времето в планината се сменя бързо;',
            'шапка, слънчеви очила и крем с висок фактор, защото слънцето на височина е силно;',
            'дълги панталони и дрехи, които покриват раменете и коленете, за селата и посещения на джамии.',
          ],
        },
      ],
    },
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Киргистан - юрти, коне и високи планини | Пътуване само за жени | Amelia Travel',
      description:
        '10-дневно пътуване в Киргистан с юрти край Сон-Кул, конни преходи, Исък-Кул, лов с орли, Алтин-Арашан и номадска култура.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/kyrgyzstan-tour/',
    },
  };
}

function createAmeliaMoroccoTour(): TourDetailContent | undefined {
  const moroccoTour = TOUR_DETAIL_CONTENT.find((tour) => tour.slug === 'morocco-tour');

  if (!moroccoTour) {
    return undefined;
  }

  return {
    ...moroccoTour,
    id: 'amelia-morocco-tour',
    title: 'Мароко - сини градове и златни дюни',
    destination: {
      country: 'Мароко',
      region: 'Казабланка, Шефшауен, Фес, Мерзуга, Маракеш',
      startLocation: 'Маракеш',
      endLocation: 'Маракеш',
    },
    category: 'Само за жени',
    duration: {
      days: 12,
      nights: 11,
    },
    price: {
      amount: 2180,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 10,
      max: 16,
    },
    departures: [
      { date: '2027-04-21', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-05-26', ageGroupLabel: 'Група 40-65 г.' },
    ],
    departuresNote:
      'Организираме всяко пътуване в две дати, за да пътувате с жени на сходна възраст и в сходен етап от живота.',
    heroImage: {
      src: `${AMELIA_MOROCCO_ASSET_BASE}/morocco-hero.webp`,
      alt: 'Мароко - пътуване само за жени с Amelia Travel',
      width: 1600,
      height: 921,
    },
    introduction: [
      '12 дни от Атлантическия бряг до дюните на Сахара. Пътуване само за жени - с компания от жени, които са тръгнали да видят света по същия начин като теб.',
      'Има един момент - някъде между сините улички на Шефшауен и кехлибарената тишина на Сахара - в който Мароко спира да бъде дестинация и започва да прилича на сън, който вече си сънувала. Това 12-дневно пътуване е създадено точно заради това усещане.',
      'Тръгваме заедно от София и започваме от атлантическия бряг, където джамията Хасан II се издига от океана като застинала в камък молитва. Оттам поемаме на север към Шефшауен, където всяка стена е боядисана в цвета на безоблачно небе. Минаваме през средновековните улички на Фес, покрай кожарските работилници - традиция, която има корени в историята на града отпреди повече от хиляда години и чиито техники и днес се предават от поколение на поколение. Прекосяваме Среден Атлас, спираме там, където диви берберски макаци те наблюдават от клоните, и слизаме към Сахара точно когато залязващото слънце подпалва дюните на Ерг Шеби.',
      'И после - тишината. Една нощ в лагер сред дюните, под безкрайния Млечен път, потопени в най-старата тишина на света.',
      {
        text: 'Оттам пътят продължава през клисурата Тодра, долината на хилядата казби и древните глинени кули на ',
        linkText: 'Аит Бен Хаду',
        link: 'https://whc.unesco.org/en/list/444/',
        trailingText:
          ' - преди Високият Атлас най-накрая да те пусне в организирания хаос и опияняващата красота на Маракеш. Подходящ финал за пътуване, което живее от контрасти: пустинна тишина едната вечер, градска енергия - следващата.',
      },
    ],
    highlights: [
      {
        title: {
          text: 'Изгуби се из сините улички на Шефшауен.',
          linkText: '',
          link: '',
        },
        image: {
          src: `${AMELIA_MOROCCO_ASSET_BASE}/highlights/morocco-highlight-1.webp`,
          alt: 'Сини улички в медината на Шефшауен',
          width: 300,
          height: 300,
        },
      },
      {
        title: {
          text: 'Застани на ръба на Атлантика и вдигни поглед към една от най-големите джамии в Африка.',
          linkText: '',
          link: '',
        },
        image: {
          src: `${AMELIA_MOROCCO_ASSET_BASE}/highlights/morocco-highlight-2.webp`,
          alt: 'Джамията „Хасан II“ в Казабланка',
          width: 300,
          height: 300,
        },
      },
      {
        title: {
          text: 'Върви сред руините на Волубилис, където римски мозайки и мраморни арки изникват насред мароканския пейзаж.',
          linkText: '',
          link: '',
        },
        image: {
          src: `${AMELIA_MOROCCO_ASSET_BASE}/highlights/morocco-highlight-3.webp`,
          alt: 'Римските руини на Волубилис',
          width: 300,
          height: 300,
        },
      },
      {
        title: {
          text: 'Потъни в лабиринта на Фес ел Бали - средновековен град без автомобили, където времето сякаш е застинало.',
          linkText: '',
          link: '',
        },
        image: {
          src: `${AMELIA_MOROCCO_ASSET_BASE}/highlights/morocco-highlight-4.webp`,
          alt: 'Медината и кожарските работилници във Фес',
          width: 300,
          height: 300,
        },
      },
      {
        title: {
          text: 'Стани преди изгрев и гледай как първите слънчеви лъчи превръщат кулите на Аит Бен Хаду в злато.',
          linkText: '',
          link: '',
        },
        image: {
          src: `${AMELIA_MOROCCO_ASSET_BASE}/highlights/morocco-highlight-5.webp`,
          alt: 'Аит Бен Хаду на изгрев',
          width: 300,
          height: 300,
        },
      },
    ],
    included: [
      'Настаняване според описанието',
      'Дейности според програмата',
      'Входни такси за посочените обекти',
      'Наземен транспорт',
      'Местни екскурзоводки',
      'Хранения според дневната програма',
      'Представителка на Amelia Travel, която пътува с групата от София и обратно',
      'Медицинска застраховка',
    ],
    notIncluded: [
      'Самолетни билети',
      'Хранения извън описаните',
      'Доплащане за единична стая - 255 EUR',
    ],
    itinerary: [
      {
        day: 1,
        title: 'София - Казабланка',
        description:
          'Пътуването започва още на летище София. Групата тръгва заедно, с представителка на Amelia Travel, която е с вас от първата минута до последната. Без притеснения за връзки, трансфери и търсене на непознати хора на непознато летище - всичко е уредено. Кацаме в Казабланка и се настаняваме в хотела. Следобед ще се разходим по крайбрежния булевард Корниш, откъдето ще видим отвън и една от емблемите на града - джамията „Хасан II“, издигнала се над Атлантическия океан. После просто ще оставим Казабланка да ни поведе със своя ритъм, докато слънцето бавно се спуска към водата. Вечерта тук е най-оживено - излизат семейства и компании, появяват се продавачи на улична храна, кафенетата се пълнят, а въздухът мирише на сол. Нямаме списък със забележителности, който да гоним, и точно това е идеята: първите часове в Мароко минават без бързане.',
        descriptionHighlights: [{ term: 'джамията „Хасан II“' }],
        accommodation: 'Традиционен риад в сърцето на Казабланка',
        meals: ['закуска'],
      },
      {
        day: 2,
        title: 'Казабланка - Рабат - Шефшауен',
        description:
          'Тръгваме рано от Казабланка, а малко повече от час по-късно вече сме в Рабат - тихата и елегантна столица на Мароко. Започваме от минарето Хасан - недовършено от XII век, то се издига и днес сред стотиците прекършени колони, останали като следа от една несбъдната амбиция. Оттам се изкачваме до Казбата на Удаите - укрепена медина с варосани стени и улички, обрасли в бугенвилия, надвиснала точно над мястото, където реката се влива в Атлантика. Следобед поемаме на север. Следващите около пет часа пътят ни превежда през планината Риф, а пейзажът зад прозореца се променя с всеки завой. Пристигаме в Шефшауен точно когато вечерната светлина пада върху прочутите сини улички.',
        descriptionHighlights: [
          { term: 'Рабат' },
          { term: 'минарето Хасан' },
          { term: 'Шефшауен' },
        ],
        accommodation: 'Хотел в сърцето на синия град',
        meals: ['закуска'],
      },
      {
        day: 3,
        title: 'Шефшауен',
        description:
          'Започваме с обиколка на синята медина заедно с местната ни водачка. В Шефшауен всяка уличка прилича на предишната, само в друг нюанс синьо, затова е добре първата обиколка да бъде с човек, който познава града. Минаваме покрай скрити площадчета, вековни стени и работилници на майстори зад врати без табели. Следобедът остава свободен, за да разгледаш града в свое темпо и без водач. Можеш да свиеш в някоя тиха уличка, да разгледаш магазинчетата без бързане или да тръгнеш след местните към Рас ел-Ма - планинския извор в края на града, където ледената вода тече целогодишно. Ако си в настроение за изкачване, пътеката до Испанската джамия си заслужава всяка стъпка, а гледката към залеза е сред най-красивите в Мароко. Вечерта се събираме отново за разходка из синия град, когато уличките се изпразват и Шефшауен най-накрая показва по-тихото си лице.',
        descriptionHighlights: [{ term: 'Рас ел-Ма' }],
        accommodation: 'Хотел в сърцето на синия град',
        meals: ['закуска'],
      },
      {
        day: 4,
        title: 'Шефшауен - Фес',
        description:
          'Днес пътят води на юг, там, където започва древната история на Мароко. Първо спираме във Волубилис - един от най-впечатляващите и добре запазени римски археологически обекти в Северна Африка. Тук някога е кипял животът на римската Мавретания Тингитана - днес сред руините ще откриеш мозаечни подове, древни преси за маслиново масло и мраморни арки, останали насред мароканските поля. Място, на което си струва да отделим време. Оттам продължаваме към императорския град Мекнес и портата Баб ел-Мансур - огромна, покрита със зелена и синя керамика, с мраморни колони, донесени от руините на Волубилис. От пръв поглед се вижда защо през XVII век Мекнес е била столица на Мароко. Привечер стигаме до Фес - най-старият императорски град в Мароко и от онези места, които не се разкриват наведнъж. Зад глухите стени на медината се крият дворове, медресета и джамии, а зад всеки завой - малко занаятчийско ателие. Предстоят ни две нощувки на това омагьосващо място.',
        descriptionHighlights: [
          { term: 'Волубилис' },
          { term: 'град Мекнес' },
          { term: 'портата Баб ел-Мансур' },
          { term: 'Фес' },
        ],
        accommodation: 'Риад в медината на Фес',
        meals: ['закуска'],
      },
      {
        day: 5,
        title: 'Фес',
        description:
          'Няма много места като Фес ел Бали - нито в Мароко, нито другаде по света. Това е средновековен град под закрилата на ЮНЕСКО, добре скрит от шума на колите - поради простата причина, че те не се допускат в него. Улиците му следват лабиринтна структура, оформена още през IX век и запазила се почти непроменена повече от хиляда години. Тази сутрин влизаме навътре с местната ни екскурзоводка - човек, който знае как да разчете този град и да ни покаже какво се крие зад привидния му хаос. Маршрутът минава през прочутите кожарски работилници Шуара, където цветовете и миризмите те обливат едновременно, затова предварително сме се погрижили всяка да има подръка стръкче прясна мента. Продължаваме през суковете на кожарите и медникарите и стигаме до двора на Ал-Карауин, основан през 859 г. и считан за най-старата непрекъснато действаща институция за висше образование в света. Остатъкът от деня минава без програма и без водач. Можеш да се върнеш до ъгълчето, което ти е грабнало окото сутринта, или просто да вървиш и да потънеш в ритъма на града.',
        descriptionHighlights: [
          { term: 'Фес ел Бали', href: 'https://whc.unesco.org/en/list/170/' },
          {
            term: 'работилници Шуара',
            href: 'https://en.wikipedia.org/wiki/Chouara_Tannery',
          },
          { term: 'Ал-Карауин' },
        ],
        accommodation: 'Риад в медината на Фес',
        meals: ['закуска'],
      },
      {
        day: 6,
        title: 'Фес - Мерзуга',
        description:
          'Днес ни чака дълъг път на юг, но всеки километър си заслужава. Спираме първо в кедровата гора край Азру, където диви берберски макаци се разхождат свободно между дърветата. Свикнали са с хората и не се притесняват особено от посетители - така че не се изненадвай, ако някой от тях се окаже доста по-близо, отколкото си очаквала. После пейзажът поема нещата в свои ръце. Планинското зелено бавно отстъпва път на пустинната охра, въздухът изсъхва, а хоризонтът се изравнява. Докато стигнем Мерзуга, разговорите в колата стихват и всички погледи са насочени към пейзажа, който ще ни придружава следващите два дни. Пристигаме в Мерзуга привечер и се настаняваме в хотела в самия край на дюните на Ерг Шеби - голямото пясъчно море, което е част от Сахара. Вечерта е за почивка след дългия път, а небето над пустинята разкрива нещо, което градските светлини отдавна са ни накарали да забравим - колко много звезди всъщност има.',
        descriptionHighlights: [
          { term: 'кедровата гора край Азру' },
          { term: 'Мерзуга' },
          { term: 'дюните на Ерг Шеби' },
          { term: 'Сахара' },
        ],
        accommodation: 'Хотел в Мерзуга, в края на дюните',
        meals: ['закуска'],
      },
      {
        day: 7,
        title: 'Мерзуга',
        description:
          'Сутринта посещаваме Хамлия - малко пустинно селце, чиито жители са потомци на хора с произход от Западна Африка, доведени в Мароко през Сахара преди векове. Заедно с тях е дошла и музиката гнауа: ритуална музика, изпълнявана с триструнна лютня, метални кастанети и пеене под формата на въпроси и отговори, вписана от ЮНЕСКО в списъка на нематериалното културно наследство. Тук ни посрещат с концерт на живо и това е нещо съвсем различно от дюните - може би най-неочакваната част от Сахара. Следобед се качваме на камили и потегляме навътре в дюните към пустинния лагер. Преходът е кратък и спокоен, точно навреме за залеза над Ерг Шеби. Оттук нататък няма програма - почивай, попий тишината или просто гледай как светлината се променя по пясъка. Вечерята е приготвена на място под открито небе - Млечният път се извива над теб на едно от най-тъмните места на земята.',
        descriptionHighlights: [{ term: 'Хамлия' }, { term: 'музиката гнауа' }],
        accommodation: 'Пустинен лагер сред дюните на Ерг Шеби',
        meals: ['закуска', 'обяд', 'вечеря'],
      },
      {
        day: 8,
        title: 'Мерзуга - Бумалн Дадес',
        description:
          'След закуска потегляме с джипове 4x4 и пустинята остава зад гърба ни. Днес пейзажът се променя отново. Стигаме до клисурата Тодра, където отвесни скали, достигащи на места до 300 метра, се издигат право от земята, а по дъното на каньона тече студена река. Преминаваме я пеша, докато стените сякаш се затварят от двете ни страни. Пред нас долината Дадес разкрива една от най-впечатляващите гледки в Мароко - така наречените „маймунски пръсти“. Това са пясъчникови колони, ерозирали в толкова правилни форми, че изглеждат почти изваяни нарочно. Вечерта се настаняваме в семейна къща за гости в Бумалн Дадес.',
        descriptionHighlights: [{ term: 'клисурата Тодра' }, { term: 'долината Дадес' }],
        accommodation: 'Къща за гости в Бумалн Дадес',
        meals: ['закуска'],
      },
      {
        day: 9,
        title: 'Долината Дадес - Аит Бен Хаду',
        description:
          'Пътят ни на запад минава по един от най-впечатляващите исторически маршрути в Мароко. Из предсахарските хълмове са пръснати древни казби, една след друга. Спираме в Скура - малко градче, потънало в гъст палмов оазис насред полупустинята. Между дърветата са скрити стари казби - укрепени домове от глина и слама, с високи ъглови кули, строени за цял род. Днес се рушат и почти са се слели с пейзажа около тях. По пътя към Тифултут спираме в Tawabil - женски кооператив в Уарзазат, в който местни жени изработват традиционни продукти по стари технологии и сами продават продукцията си. Влизаме в Atlas Studios - едно от най-големите филмови студиа в света, където мароканската пустиня е влизала в ролята на Древен Рим, Египет, Йерусалим и дори Вестерос. Следобед стигаме до Аит Бен Хаду, когато тълпите от еднодневните екскурзии вече са си тръгнали. Този ксар под закрилата на ЮНЕСКО стои тук от векове, а тази вечер е и нашият дом. Спим в самото село, в къща за гости в стил казба - глинени стени, тесни стълби и тишина, в която лесно губиш представа за времето.',
        descriptionHighlights: [
          { term: 'Скура' },
          { term: 'Tawabil - женски кооператив в Уарзазат' },
          { term: 'Atlas Studios' },
          { term: 'Аит Бен Хаду', href: 'https://whc.unesco.org/en/list/444/' },
        ],
        accommodation: 'Къща за гости в стил казба, в самия ксар',
        meals: ['закуска'],
      },
      {
        day: 10,
        title: 'Аит Бен Хаду - Маракеш',
        description:
          'Днес ставаме преди изгрев и всяка минута недоспиване си струва гледката, която ще се разкрие пред нас. Когато първата светлина докосне древните глинени кули на Аит Бен Хаду, целият ксар става златен. Няма тълпи, няма шум - само групата и един от онези тихи моменти, запазени единствено за ранобудните. След закуска поемаме по пътя към Високия Атлас през прохода Тизи н’Тичка - най-високият планински проход в Мароко, на над 2200 метра, с многобройни завои и берберски села, накацали по склоновете. След като започне спускането, въздухът бързо се затопля. Привечер стигаме до Маракеш. След тишината на пустинята градът ни посреща с пълна сила: клаксони, мотопеди, музика и аромат на печено месо. Вечерта е свободна, а ние бихме я започнали от някой покривен бар над площад Джемаа ел-Фна - точно в онзи час, когато долу сергиите се разпъват, огньовете пламват и площадът започва да се изпълва с живот.',
        descriptionHighlights: [
          { term: 'Тизи н’Тичка' },
          { term: 'Маракеш' },
          { term: 'Джемаа ел-Фна' },
        ],
        accommodation: 'Риад в медината на Маракеш',
        meals: ['закуска'],
      },
      {
        day: 11,
        title: 'Маракеш',
        description:
          'Започваме деня в градината Мажорел - емблематичното място с наситеносините стени, създадено от художника Жак Мажорел и по-късно спасено от забрава от Ив Сен Лоран. Продължаваме към Le Jardin Secret - скрита в сърцето на медината градина, която предлага изненадващо спокойствие само на крачки от оживените сукове. Обядваме в Amal Women’s Training Center - място, в което жени от уязвими общности се обучават на професионални умения в кухнята и ресторантьорството. Част от обучението им се случва именно тук, а на масата ни идва домашна мароканска храна, приготвена от тях самите. След завършването на програмата много от жените намират работа в ресторанти и кухни из Маракеш. Следобедът е изцяло твой и минава без екскурзовод. Обиколи суковете без посока, запази си хамам или си намери кафене и гледай Маракеш как си живее.',
        descriptionHighlights: [
          { term: 'градината Мажорел' },
          { term: 'Le Jardin Secret' },
          { term: 'Amal Women’s Training Center' },
        ],
        accommodation: 'Риад в медината на Маракеш',
        meals: ['закуска'],
      },
      {
        day: 12,
        title: 'Маракеш - София',
        description:
          'Сутринта е без бързане. Наспи се, закуси спокойно в риада и после направи последна обиколка на суковете или се върни на онова място, което ти хвана окото вчера. След това тръгваме заедно към летище Менара и се прибираме в София - със същата компания, с която тръгнахме преди дванайсет дни. Бслама, Мароко. До следващия път.',
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    gallery: [
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-01.webp`,
        alt: 'Мароко - снимка 1 от пътуването',
        width: 550,
        height: 932,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-02.webp`,
        alt: 'Мароко - снимка 2 от пътуването',
        width: 1045,
        height: 1045,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-03.webp`,
        alt: 'Мароко - снимка 3 от пътуването',
        width: 550,
        height: 900,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-04.webp`,
        alt: 'Мароко - снимка 4 от пътуването',
        width: 550,
        height: 1100,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-05.webp`,
        alt: 'Мароко - снимка 5 от пътуването',
        width: 550,
        height: 550,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-06.webp`,
        alt: 'Мароко - снимка 6 от пътуването',
        width: 550,
        height: 550,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-07.webp`,
        alt: 'Мароко - снимка 7 от пътуването',
        width: 1100,
        height: 550,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-08.webp`,
        alt: 'Мароко - снимка 8 от пътуването',
        width: 550,
        height: 550,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-09.webp`,
        alt: 'Мароко - снимка 9 от пътуването',
        width: 550,
        height: 550,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-10.webp`,
        alt: 'Мароко - снимка 10 от пътуването',
        width: 1100,
        height: 550,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-11.webp`,
        alt: 'Мароко - снимка 11 от пътуването',
        width: 1100,
        height: 550,
      },
      {
        src: `${AMELIA_MOROCCO_ASSET_BASE}/gallery/morocco-gallery-12.webp`,
        alt: 'Мароко - снимка 12 от пътуването',
        width: 550,
        height: 550,
      },
    ],
    faq: {
      heading: 'Всичко, което е добре да знаеш преди да тръгнем',
      intro:
        'Събрали сме въпросите, които ни задават най-често - от визи и багаж до пари, храна и облекло. Ако нещо липсва, пиши ни.',
      items: [
        {
          question: 'Какво прави това пътуване „само за жени“ и кой ще води групата?',
          answer: [
            'За нас разликата е преди всичко в атмосферата. Някои идват сами, други с приятелка, а след няколко дни вече сме компания от жени с общи интереси, избрали да преживеят точно тази дестинация заедно.',
            'Има неща, които друга жена разбира без обяснение - че си уморена, че днес просто искаш да си починеш в свободния следобед, че ти се говори за неща, които може би не би споделила в смесена група. И че, разбира се, ти трябва поне една свястна снимка.',
            'От София тръгвате заедно с представителка на Amelia Travel, а в Мароко към групата се присъединява местна екскурзоводка, която познава страната отвъд туристическите маршрути.',
            'Единственото изключение са шофьорите на местния транспорт, които може да са мъже. Те са опитни и проверени професионалисти, но не са част от екипа, с който прекарвате дните си.',
            'Ако не си сигурна дали това е твоето пътуване, пиши ни. Ще го обсъдим.',
          ],
        },
        {
          question: 'Мога ли да доведа сина си, партньора си или мъж от семейството?',
          answer: [
            'Не. Пътуването е само за жени и това важи без изключения, независимо от възрастта или роднинската връзка.',
          ],
        },
        {
          question: 'Подходящо ли е за жени, които пътуват сами?',
          answer: [
            'Да, и повечето участнички идват точно така. Тъй като тръгваме заедно от София, не ти се налага да се оправяш сама с летище, полет и трансфер в непозната държава. Можеш да делиш стая с друга пътничка - ние се грижим за подбора - или да си вземеш самостоятелна стая срещу доплащане.',
          ],
        },
        {
          question: 'На каква възраст са жените в групата?',
          answer: [
            'Между 20 и 65 години. За да пътуваш с жени на сходна възраст и в сходен етап от живота, всяко пътуване предлагаме в две дати - за групи 20-45 г. и 40-65 г.',
          ],
        },
        {
          question: 'Какво да очаквам от престоя в риад?',
          answer: [
            'Избираме риади, а не хотели, защото искаме нощувката да е част от пътуването, а не просто легло. Риадът е традиционна мароканска къща, построена около вътрешен двор, обикновено в самото сърце на медината.',
            'Затова обаче държим да те предупредим за няколко неща. Сградите са стари и отоплението и климатикът не работят навсякъде еднакво добре. Дебелите стени често спират Wi-Fi сигнала, преди да стигне до стаите, така че разчитай на мобилен интернет. И почти навсякъде има два-три етажа без асансьор, тоест багажът се качва по стълби.',
          ],
        },
        {
          question: 'Как да се обличам по време на пътуването?',
          answer: [
            'Съветваме те да покриваш раменете и коленете, особено в по-малките градове, селските райони и религиозните обекти. Мароко е мюсюлманска страна със силна култура на скромност и малкото съобразяване в облеклото се забелязва и оценява.',
            'Не е нужно да сменяш гардероба си. Леките, свободни дрехи вършат двойна работа, защото пазят и от слънцето, а преди тръгване ще ти изпратим списък какво да сложиш в куфара.',
          ],
        },
        {
          question: 'Колко физически натоварващо е пътуването?',
          answer: [
            'Програмата съчетава разходки пеша, кратки преходи и доста часове в микробус. В някои дни, като обиколката на Фес ел Бали или изкачването до Испанската джамия в Шефшауен, се върви по неравни калдъръмени улички и е добре да стъпваш уверено. Ездата с камила към лагера е кратка и спокойна.',
            'Средна физическа форма е напълно достатъчна и нищо в програмата не изисква спортна подготовка. Ако имаш конкретно притеснение, пиши ни преди да резервираш и ще ти отговорим честно.',
          ],
        },
        {
          question: 'Кое е най-доброто време за това пътуване?',
          answer: [
            'Организираме пътуването през април и май, защото през пролетта температурите са поносими и в планината, и в пустинята, и в градовете. Лятото в Сахара може да е много горещо, а през зимата проходите понякога са затрупани със сняг. Следим прогнозата преди всяко тръгване и те уведомяваме, ако нещо може да промени програмата.',
          ],
        },
        {
          question: 'Нужна ли ми е виза за Мароко?',
          answer: [
            'Не. Българските граждани не се нуждаят от виза за престой до 90 дни. Паспортът ти трябва да е валиден поне шест месеца след датата на връщане. Ако пътуваш с паспорт на друга държава, провери изискванията в мароканското посолство, а ако не си сигурна, ще те насочим.',
          ],
        },
        {
          question: 'Каква е валутата и мога ли да плащам с карта?',
          answer: [
            'Валутата е мароканският дирхам (MAD). За ежедневните разходи ще ти трябват пари в брой, защото суковете, уличната храна, бакшишите и по-малките къщи за гости рядко приемат карти. В градовете има банкомати, в селските райони са рядкост.',
            'Най-удобно е да изтеглиш кеш в Казабланка, Фес или Маракеш, преди да тръгнем на юг. И едно важно нещо: дирхами не се обменят извън Мароко, така че към края тегли само колкото ще похарчиш.',
          ],
        },
        {
          question: 'Откъде да изтегля или обменя пари в брой за пътуването?',
          answer: [
            'Марокански дирхами можеш да си купиш и предварително в България, в някои обменни бюра, но не навсякъде и обикновено при заявка. Ако не успееш, няма проблем: вземи евро в брой и ги обмени на място, на летището, в банка или в обменно бюро. Курсът е сходен навсякъде и не е нужно да търсиш най-доброто предложение.',
            'Тегленето от банкомат също работи, но повечето български банки удържат такса за теглене извън ЕС, така че провери условията си преди да тръгнеш.',
          ],
        },
        {
          question: 'Ще имам ли интернет и колко ще ми струва?',
          answer: [
            'Мароко не е в ЕС, тоест европейският роуминг не важи и цените са високи. Най-евтиното решение е eSIM карта, която активираш още от България, или местна SIM карта от летището в Казабланка.',
            'В риадите и хотелите има Wi-Fi, но заради дебелите стени често работи само в общите части. В пустинния лагер не разчитай на връзка изобщо.',
          ],
        },
        {
          question: 'Трябва ли ми адаптер за контактите?',
          answer: ['Не. Мароко ползва същите контакти и същото напрежение като България.'],
        },
        {
          question: 'Може ли да се пие вода от чешмата?',
          answer: [
            'По-добре пий бутилирана или филтрирана вода през цялото пътуване, включително когато си миеш зъбите в по-малките населени места. Бутилираната вода е евтина и се намира навсякъде по маршрута.',
          ],
        },
        {
          question: 'Как да се пазаря в суковете?',
          answer: [
            'Съветваме те да започнеш от около половината на исканата цена и да се срещнете някъде по средата. В суковете пазаренето е очаквано и е по-скоро разговор, отколкото търговия, така че не бързай и не се чувствай под натиск. Има обаче едно правило - не започвай да се пазариш за нещо, което не смяташ да купиш.',
            'Ако не си сигурна дали цената е честна, питай екскурзоводката - за това е там.',
          ],
        },
        {
          question: 'Какво да знам за бакшишите?',
          answer: [
            'Бакшишът е обичаен и се приема с благодарност. В ресторант се дават около 10-15% от сметката, на местните екскурзоводи по 50-100 MAD на ден, на шофьорите по 20-50 MAD, а на всеки, който помогне с багажа - нещо дребно. Преди тръгване ще получиш подробна информация, за да не се чудиш на място.',
          ],
        },
        {
          question: 'Безопасно ли е да се пътува в Мароко?',
          answer: [
            'Работим в Мароко от години и не бихме водили групи там, ако не смятахме, че е спокойно. Местният ни екип следи обстановката през цялото време, следим и препоръките на МВнР и ще те уведомим веднага, ако има нещо важно.',
            'Останалото е обичайното внимание, което би проявила във всеки голям град - наглеждай багажа си в оживените медини, ползвай транспорта, който сме уредили, и се вслушвай в съветите на екскурзоводката.',
          ],
        },
        {
          question: 'Нужни ли са ваксини или здравни предпазни мерки?',
          answer: [
            'Мароко не изисква конкретни ваксини за влизане, но си струва рутинните ти имунизации да са актуални. Някои пътуващи избират профилактика срещу хепатит А и коремен тиф, а личният ти лекар или специалистите от Имунизационен кабинет за пътуващи в чужбина ще те посъветват според твоята история.',
            'Вземи си и малка аптечка със слънцезащита, сашета за рехидратация и лекарствата, които ползваш. В градовете аптеките са добре заредени, а в селските райони се намират по-трудно.',
          ],
        },
        {
          question: 'На какъв език се говори и трябва ли да знам арабски?',
          answer: [
            'Мароко е многоезична страна. Родните езици са даража (марокански арабски) и тамазигт (берберски), а френският се говори широко в градовете, хотелите и ресторантите. Английският е все по-разпространен в туристическите места, но и без него няма да имаш проблем, защото представителката на Amelia Travel и местната екскурзоводка са с теб през цялото време. Все пак няколко думи вършат чудеса - едно „шукран“ (благодаря) ще ти донесе усмивка почти навсякъде.',
          ],
        },
        {
          question: 'Каква храна да очаквам и съобразявате ли се с хранителни режими?',
          answer: [
            'Храната е голяма част от преживяването в Мароко - ароматни таджини, приготвяни бавно с часове, топъл хляб, свежи салати и пастила - онова необичайно, но прекрасно съчетание на сладко и солено. В много от местните заведения храната се поднася за споделяне, така че ще имаш възможност да опиташ по малко от всичко.',
            'Вегетариански варианти се предлагат почти навсякъде, а повечето хранителни режими и непоносимости могат да бъдат съобразени, ако ни предупредиш предварително. Просто ни кажи още при резервацията и ще се погрижим да уведомим местните ни партньори.',
            'Имай предвид, че в традиционните марокански заведения обикновено няма свинско месо и алкохол. В международните хотели и някои по-туристически ресторанти обаче могат да се предлагат и двете.',
          ],
        },
      ],
    },
    enquiry: {
      enabled: true,
      cta: 'Запази мястото си',
    },
    seo: {
      title: 'Мароко - сини градове и златни дюни | Пътуване само за жени | Amelia Travel',
      description:
        '12-дневно пътуване само за жени от София до Мароко: Казабланка, Шефшауен, Фес, дюните на Ерг Шеби, клисурата Тодра, Аит Бен Хаду и Маракеш.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/morocco-tour/',
    },
    departureReturn: {
      departure: 'Летище София',
      return: 'Летище София',
    },
  };
}

function createAmeliaIndiaTour(): TourDetailContent {
  const indiaHeroImage: TourImage = {
    src: `${AMELIA_INDIA_ASSET_BASE}/india-hero.webp`,
    alt: 'Тадж Махал в Агра, Индия',
    width: 2560,
    height: 515,
  };
  const indiaHighlightImage = (index: 1 | 2 | 3 | 4 | 5): TourImage => ({
    src: `${AMELIA_INDIA_ASSET_BASE}/highlights/india-highlight-${index}.webp`,
    alt: 'Северна Индия отблизо',
    width: 150,
    height: 150,
  });

  return {
    id: 'amelia-india-tour',
    slug: 'india-tour',
    title: 'Северна Индия отблизо',
    fitnessLevel: 'Easy',
    destination: {
      country: 'Индия',
      region: 'Варанаси, Ню Делхи, Джайпур, Агра',
      startLocation: 'София',
      endLocation: 'София',
    },
    category: 'Само за жени',
    duration: {
      days: 14,
      nights: 13,
    },
    price: {
      amount: 1690,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 10,
      max: 16,
    },
    departures: [
      { date: '2027-02-24', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-03-03', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-10-10', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-10-14', ageGroupLabel: 'Група 40-65 г.' },
    ],
    departuresNote:
      'Организираме всяко пътуване в две дати, за да пътувате с жени на сходна възраст и в сходен етап от живота.',
    heroImage: indiaHeroImage,
    introduction: [
      'Индия не е страна, която можеш да побереш в няколко думи. Тя е шумна и тиха, цветна и семпла, хаотична и удивително подредена в собствения си ритъм. Понякога ще те накара да се усмихнеш, друг път ще те изненада, а на моменти просто ще ти се прииска да спреш и да гледаш.',
      'Делхи ще ни посрещне с оживените си улици, миризмата на подправки и непрекъснатите клаксони, а само след час ще ни остави в тишината на градините около гробницата на Хумаюн. В Джайпур ще се разходим сред розовите фасади на стария град, ще надникнем в света на махараджите и ще видим как местни жени превръщат обикновения плат в цветни истории с помощта на дървени блокчета и естествени бои - техника, предавана от поколения. По пътя към Агра ще слезем до Чанд Баори - стъпаловиден кладенец, чиито размери трудно се побират в един поглед. А във Варанаси ще застанем два пъти пред една и съща река, но ще я усетим по два напълно различни начина: вечерта, когато е огън, песнопения и хиляди хора по стъпалата, и рано сутринта, когато е само лодката и градът, който още не се е събудил.',
      'Четиринайсет дни, малка група жени и една страна, която не бърза да се обяснява.',
    ],
    highlights: [
      {
        title: {
          text: 'Тадж Махал на живо - мраморът, който сменя цвета си според светлината.',
          linkText: '',
          link: '',
        },
        image: indiaHighlightImage(1),
      },
      {
        title: {
          text: 'Ганг два пъти - вечерната аарти от лодка (огън, камбани, хиляди хора) и същата река на изгрев, когато е само тишина.',
          linkText: '',
          link: '',
        },
        image: indiaHighlightImage(2),
      },
      {
        title: {
          text: 'Блокпечат с жените от Багру - ръчни дървени блокове, естествени багрила, техника от поколения.',
          linkText: '',
          link: '',
        },
        image: indiaHighlightImage(3),
      },
      {
        title: {
          text: 'Стария Делхи - Чандни Чоук пеша и разходка със Salaam Baalak Trust, водена от младежи, живели по тези улици.',
          linkText: '',
          link: '',
        },
        image: indiaHighlightImage(4),
      },
      {
        title: {
          text: 'Чанд Баори - 3500 стъпала на 13 нива, 30 метра надолу в земята.',
          linkText: '',
          link: '',
        },
        image: indiaHighlightImage(5),
      },
    ],
    included: [
      '13 нощувки в хотели по програмата или подобни, на база двойна стая',
      '13 закуски и 1 вечеря (Harsoli Haveli)',
      'Вътрешен полет Варанаси – Ню Делхи, икономична класа',
      'Влак Агра – Варанаси, AC chair car',
      'Целият наземен транспорт и трансферите по програмата с климатизирано превозно средство',
      'Входни такси за всички обекти по програмата',
      'Джипове до Амбер Форт',
      'Работилница по традиционен блокпечат в Багру с местни жени',
      'Йога сесия в Джайпур',
      'Кулинарна демонстрация с вечеря в Harsoli Haveli',
      'Разходка със Salaam Baalak Trust в Стария Делхи',
      'Рисунка с къна',
      'Разходка с електрическа рикша във Варанаси',
      'Две разходки с лодка по Ганг – вечерната аарти и изгревът, вкл. спасителни жилетки',
      'Местни англоговорящи водачки през цялото пътуване',
      'Придружител от Amelia Travel от София',
      '2 бутилки вода (0,5 л) на човек на ден по време на пътуванията с автомобил',
      'Медицинска застраховка',
      'Всички местни данъци и такси',
    ],
    notIncluded: [
      'Международен самолетен билет София – Делхи – София',
      'Виза за Индия',
      'Обеди и вечери извън посочените в програмата',
      'Напитки, вкл. вода, в хотелите и ресторантите',
      'Такси за професионална фото- и видеотехника в обектите',
      'Бакшиши за водачи, шофьори и обслужващ персонал',
      'Разходи от личен характер – пране, телефон, минибар, медицински разходи',
      'Доплащане за единична стая - 415 EUR',
      'Всичко, което не е изрично посочено в „Включено в цената“',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Добре дошли в Ню Делхи',
        description:
          'Първата ни среща с Индия ще бъде в Делхи – град, в който няколко различни епохи съществуват едновременно. Днешната столица е събрала в себе си следите на няколко по-стари града, строени, разрушавани и възстановявани през вековете, и всичко това живее едновременно с модерния мегаполис. На летището ще ни посрещне местният ни представител и ще ни изпрати до хотела. Ако времето ни позволи, първата ни разходка ще бъде в Connaught Place – един от централните райони на Ню Делхи, разположен около колониални сгради с характерни колонади. Днес тук има магазини, ресторанти, кина и кафенета. А на Janpath Market ще можем да започнем с първите малки покупки – пъстри сарита, бродирани чанти и онези дребни неща, които по-късно ще ни напомнят за Индия.',
        descriptionHighlights: [{ term: 'Connaught Place' }, { term: 'Janpath Market' }],
        accommodation: 'Хотел в старата част на Ню Делхи',
        meals: [],
      },
      {
        day: 2,
        title: 'Историята на Делхи',
        description:
          'Днес ще се движим между няколко епохи на един и същи град. Започваме при Кутуб Минар (Qutub Minar) – 72,5-метрова тухлена кула, построена през 1192 г., която се издига над руините на исторически комплекс, оформян в продължение на векове. Обект на световното наследство на ЮНЕСКО, тя е един от ранните и най-впечатляващи примери за ислямска архитектура в Индия. Оттам минаваме през представителната част на Ню Делхи – Портата на Индия (India Gate), военният мемориал и един от символите на града, и Rashtrapati Bhavan – официалната резиденция на президента на Индия, чиито мащаби се усещат истински чак когато застанем пред нея. Следобед сме в Gurudwara Bangla Sahib – един от най-значимите сикхски храмове в Делхи, свързан с осмия гуру Гуру Хар Кришан. Около свещеното езеро във вътрешния двор хората идват и си отиват през целия ден, а обувките остават на входа. Тук впечатлява не толкова архитектурата, колкото самото движение на храма. Ще завършим деня сред градините на гробницата на Хумаюн – един от архитектурните предшественици на Тадж Махал. След шумните улици на Делхи тук всичко изведнъж става по-тихо: геометрични градини, водни канали, червен пясъчник. В същия комплекс са и други гробници от XVI век, както и Arab Serai – мястото, където са живели занаятчиите, работили по изграждането на гробницата.',
        descriptionHighlights: [
          { term: 'Кутуб Минар (Qutub Minar)' },
          { term: 'Портата на Индия (India Gate)' },
          { term: 'Gurudwara Bangla Sahib' },
          { term: 'гробницата на Хумаюн' },
        ],
        accommodation: 'Хотел в старата част на Ню Делхи',
        meals: ['закуска'],
      },
      {
        day: 3,
        title: 'Старият Делхи',
        description:
          'Днес ще видим Делхи отблизо – по тесните му улици, сред пазарите и местата, където градът не просто се разглежда, а се преживява. Първо минаваме покрай Джама Масджид (Jama Masjid) – една от най-големите джамии в Индия, построена в средата на XVII век по времето на моголския император Шах Джахан, същия, който изгражда и Тадж Махал. Червеният пясъчник, белият мрамор и високите минарета се виждат отдалеч, а около джамията животът на Стария Делхи продължава както винаги – шумен, пъстър и непрекъснат. И оттам влизаме в Чандни Чоук (Chandni Chowk). Тук няма много място за бавна разходка. Има подправки, сушени плодове, сребърни бижута, пъстри платове, сладкиши, малки магазинчета и тесни улички, по които животът се движи във всички посоки едновременно. Рикши се разминават на сантиметри, някой пържи нещо на улицата, отворените магазини изнасят стоката си почти до самия тротоар. Точно тук ще усетим онази Индия, която вероятно сме си представяли, преди да дойдем. Следобед ни очаква една по-различна разходка. Salaam Baalak Trust е организация, която от 1988 г. работи с деца, живеещи и работещи по улиците на Делхи, като им осигурява грижа, образование и подкрепа. Разходката продължава почти два часа и е водена от младежи, които самите са живели на улицата, преди да попаднат под грижата на организацията. Ще преминем през Пахаргандж (Paharganj) и района около гара Ню Делхи (New Delhi Railway Station) – места, покрай които се минава бързо и рядко се спира. Тук ще ги погледнем от друга перспектива – през историите на хората, които познават тези улици отвътре. Това е от онези разходки, след които градът изглежда малко по-различно. Не защото сме видели нещо ново, а защото сме го видели през нечии очи.',
        descriptionHighlights: [
          { term: 'Джама Масджид (Jama Masjid)' },
          { term: 'Чандни Чоук (Chandni Chowk)' },
          { term: 'Salaam Baalak Trust', href: 'https://www.salaambaalaktrust.com/' },
        ],
        accommodation: 'Хотел в старата част на Ню Делхи',
        meals: ['закуска'],
      },
      {
        day: 4,
        title: 'Ню Делхи → Джайпур',
        description:
          'Днес оставяме Делхи и потегляме на юг, към Джайпур. Пътят е около 297 км и отнема близо четири часа и половина по магистралата, но е от онези пътувания, в които не се спи. Делхи постепенно остава зад нас, после започват полета, малки градчета, крайпътни чайни и камиони, изрисувани така, сякаш някой ги е обличал за празник. Някъде по средата пейзажът вече е Раджастан – по-сух, по-открит, с онази светлина, която прави всичко малко по-жълто. Джайпур е известен като Розовия град и името не е случайно. През 1876 г. махараджа Рам Сингх нарежда сградите в старата част да бъдат боядисани в розово в знак на гостоприемство преди посещението на принца на Уелс. Оттогава са минали близо век и половина, а старият град и до днес се пребоядисва в същия цвят. Теракотовите фасади, белите орнаменти по тях и сините врати са първото, което ще видим, когато влезем през някоя от старите порти. Ще се отбием в Бирла Мандир (Birla Mandir) – белият мраморен храм в подножието на хълма Моти Дунгри, посветен на Вишну и на Лакшми, богинята на благополучието.',
        descriptionHighlights: [{ term: 'Бирла Мандир (Birla Mandir)' }],
        accommodation: 'Хотел в Джайпур',
        meals: ['закуска'],
      },
      {
        day: 5,
        title: 'Джайпур',
        description:
          'Днес Джайпур ще ни покаже една от най-пъстрите си страни, но започваме бавно – с йога сесия сутринта, преди градът да се е събудил. После тръгваме с джипове към хълмовете над Джайпур, където е Амбер Форт (Amber Fort). По пътя спираме при Панна Меена Кунд (Panna Meena Kund) – впечатляващ стъпаловиден кладенец, в който симетрични стълби слизат надолу от четирите страни. Такива кладенци са били не просто начин за събиране и съхраняване на вода, а и естествено място за срещи и ежедневен живот. Оттам продължаваме към Амбер Форт (Amber Fort) – обект на световното наследство на ЮНЕСКО и една от големите забележителности на Раджастан. Крепостта съчетава моголски и индуистки традиции: високи стени, поредица от порти, вътрешни дворове и каменни алеи, а отгоре се откриват гледки към хълмовете и езерото под тях. В комплекса ще видим и храма Джагат Широмани (Jagat Shiromani Temple), както и музея Anokhi, посветен на традиционния ръчен блокпечат. На връщане минаваме покрай Хава Махал (Hawa Mahal) – Двореца на ветровете и един от символите на Джайпур. Розовата му фасада е всъщност външната стена на двореца, надупчена със стотици малки прозорчета, през които жените от кралското семейство са можели да наблюдават улицата, без да бъдат виждани. След това спираме при Джал Махал (Jal Mahal) – дворец, който сякаш плува насред езерото Ман Сагар. Следобед ни очаква една от специалните срещи в Джайпур. Ще се срещнем с местни жени от Багру (Bagru), район, известен с традиционния си ръчен блокпечат върху текстил. Ще видим как с помощта на ръчно изработени дървени блокове и естествени багрила върху плата постепенно се появяват сложни десени. Багру е особено известно с използването на растителни багрила и техниката dabu – традиционен метод за отпечатване с кал, който създава характерните за района мотиви.',
        descriptionHighlights: [
          { term: 'с йога сесия сутринта' },
          { term: 'Амбер Форт (Amber Fort)', href: 'https://en.wikipedia.org/wiki/Amber_Fort' },
          { term: 'Панна Меена Кунд (Panna Meena Kund)' },
          { term: 'Джагат Широмани (Jagat Shiromani Temple)' },
          { term: 'Хава Махал (Hawa Mahal)' },
          {
            term:
              'Ще се срещнем с местни жени от Багру (Bagru), район, известен с традиционния си ' +
              'ръчен блокпечат върху текстил.',
          },
        ],
        accommodation: 'Хотел в Джайпур',
        meals: ['закуска'],
      },
      {
        day: 6,
        title: 'Джайпур',
        description:
          'Днес ще забавим темпото и ще погледнем към града през неговото изкуство, история и традиции. Започваме със Сити Палас (City Palace) – комплексът в сърцето на стария град, чието изграждане започва през XVIII век и който и до днес е свързан с някогашното кралско семейство на Джайпур. Дворове, порти, храмове и дворци се редуват един след друг – Чандра Махал, Мубарак Махал, залата за аудиенции Диван-и-Хас и храмът Говинд Дев Джи. Оттам минаваме към Джантар Мантар (Jantar Mantar) – обсерватория от XVIII век и обект на световното наследство на ЮНЕСКО, само на няколко крачки от двореца. Деветнайсет каменни инструмента са построени за наблюдение и измерване на движението на небесните тела, между които е и най-големият каменен слънчев часовник в света. Следобед ще украсим ръцете си с къна. Ден по-рано десените се появяваха върху плата в Багру, а сега ще се появят върху кожата ни – рисувани бавно и на ръка. Вечерта, в Harsoli Haveli ще наблюдаваме демонстрация на традиционно индийско готвене – подправките, начинът на приготвяне и онези аромати, които вече няколко дни усещаме навсякъде около себе си. А после ще седнем заедно на масата.',
        descriptionHighlights: [
          { term: 'Сити Палас (City Palace)' },
          {
            term:
              'Чандра Махал, Мубарак Махал, залата за аудиенции Диван-и-Хас и храмът ' +
              'Говинд Дев Джи.',
          },
          { term: 'в Harsoli Haveli ще наблюдаваме демонстрация на традиционно индийско готвене' },
        ],
        accommodation: 'Хотел в Джайпур',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 7,
        title: 'Джайпур → Абанери → Агра',
        description:
          'Днес напускаме Джайпур и се насочваме на изток, към Агра – градът на Тадж Махал. Пътят е около 256 км и отнема близо пет часа, а по средата спираме на място, което малко хора очакват. Абанери е неголямо село в Раджастан, но в него се намира Чанд Баори (Chand Baori) – един от най-старите и най-дълбоки стъпаловидни кладенци в Индия, изграден между IX и X век. Три от стените му са покрити със стъпала – около 3500 на брой, разположени на 13 нива и подредени в прецизна геометрия. Отгоре гледката е почти хипнотизираща – ред след ред стъпала се спускат към дъното на кладенеца, на около 30 метра под земята. Чанд Баори е бил жизненоважен за хората в тази суха част на Раджастан – място, откъдето са черпили вода през цялата година, но и пространство, което остава прохладно дори през най-горещите месеци. До него се намира храмът Харшат Мата (Harshat Mata Temple), посветен на богинята на радостта и щастието. След това продължаваме към Агра.',
        descriptionHighlights: [
          { term: 'Чанд Баори (Chand Baori)' },
          { term: 'Харшат Мата (Harshat Mata Temple)' },
        ],
        accommodation: 'Хотел в Агра',
        meals: ['закуска'],
      },
      {
        day: 8,
        title: 'Агра → Фатехпур Сикри → Агра',
        description:
          'Сутринта ще посетим Агра Форт (Agra Fort) – крепостта, която в продължение на три поколения е била резиденция на моголските императори. Зад масивните стени от червен пясъчник се крие цял комплекс от дворци, градини, джамии и зали за официални аудиенции, в които ислямските и индуистките архитектурни елементи се преплитат. От някои от терасите се открива гледка към Тадж Махал от другата страна на реката. След това ще потеглим към Фатехпур Сикри (Fatehpur Sikri) – столицата, която император Акбар изгражда през XVI век и напуска около 15 години по-късно. Целият град е изграден от червен пясъчник – дворци, вътрешни дворове, павилиони и монументални порти, сред които е и Буланд Дарваза (Buland Darwaza), една от най-високите порти в света. Днес Фатехпур Сикри е необичайно добре запазен град от епохата на Моголите – място, през което можеш да се разхождаш сред дворци и дворове, които отдавна са останали без своите обитатели. След посещението се връщаме в Агра.',
        descriptionHighlights: [
          { term: 'Агра Форт (Agra Fort)', href: 'https://whc.unesco.org/en/list/251/' },
          { term: 'Фатехпур Сикри (Fatehpur Sikri)' },
          { term: 'Буланд Дарваза (Buland Darwaza)' },
        ],
        accommodation: 'Хотел в Агра',
        meals: ['закуска'],
      },
      {
        day: 9,
        title: 'Агра и Тадж Махал',
        description:
          'Има места, които си виждала толкова пъти на снимки, че си мислиш, че вече ги познаваш. Тадж Махал е едно от тях. Докато не застанеш пред него. Мраморът променя нюанса си според светлината, а отблизо се вижда нещо, което снимките трудно показват – фините орнаменти, инкрустирани с полускъпоценни камъни, и прецизността, с която е изграден всеки детайл. Симетрията е почти съвършена и има само едно изключение – саркофагът на Шах Джахан, добавен по-късно до този на съпругата му Мумтаз Махал. Строителството продължава повече от две десетилетия, а днес Тадж Махал е обект на световното наследство на ЮНЕСКО. След това отиваме на другия бряг на Ямуна, при една много по-малка гробница. Гробницата на Итмад-уд-Даула (Itmad-ud-Daula’s Tomb) е построена преди Тадж Махал и често е наричана „малкият Тадж“. Поръчва я Нур Джахан – съпругата на император Джахангир и една от най-влиятелните жени в моголската история – за своя баща. Тук белият мрамор е съчетан с фини решетъчни орнаменти и деликатни инкрустации. А след мащаба на Тадж Махал това място носи нещо друго – тишина и усещане за близост.',
        descriptionHighlights: [
          { term: 'Тадж Махал', href: 'https://whc.unesco.org/en/list/252/' },
          { term: 'Итмад-уд-Даула (Itmad-ud-Daula’s Tomb)' },
        ],
        accommodation: 'Хотел в Агра',
        meals: ['закуска'],
      },
      {
        day: 10,
        title: 'Агра → Варанаси',
        description:
          'Днес сменяме не само града, но и ритъма на пътуването. Ставаме рано – влакът тръгва в шест сутринта и пътува около седем часа на изток. През прозореца ще минава северноиндийската равнина: полета, малки гари, села, хора, които чакат по пероните. Пътуването с влак в Индия е преживяване само по себе си – начин да видиш страната не като поредица от места, а като живот, който се движи между тях. Варанаси, където пристигаме следобед, е един от най-старите непрекъснато населявани градове в света и едно от най-свещените места за индуистите. Разположен на брега на Ганг (Ganges), градът има свой собствен ритъм – шумен, духовен, понякога хаотичен и не винаги лесен за разбиране. Тук животът и смъртта са част от един и същ пейзаж, а реката присъства във всичко. Варанаси е известно и с бенареските сарита (Banarasi sarees) – традиционна коприна, тъкана на ръка от местни майстори, често с фини златни и сребърни нишки. След пристигането се настаняваме в хотела, а вечерта остава свободна.',
        descriptionHighlights: [{ term: 'Ганг (Ganges)' }],
        accommodation: 'Хотел във Варанаси',
        meals: [],
      },
      {
        day: 11,
        title: 'Варанаси и Ганг',
        description:
          'Днес ще оставим програмата да се движи малко по-бавно. По бреговете на Ганг се простират гхати – каменни стъпала, които слизат към реката и по които протича голяма част от ежедневието на Варанаси. Хората идват да се къпят, да перат, да се молят, да седнат, да започнат деня си. Два от гхатите са кремационни и там кладите горят непрекъснато – смъртта тук не е скрита, а е част от същия бряг, на който други се къпят. Това е част от живота на Варанаси, но е добре да сме подготвени за срещата с нея. В зоните на кремация снимането не е позволено. Ще посетим и района на Каши Вишванат (Kashi Vishwanath) – един от най-почитаните храмове, посветени на Шива, и едно от най-свещените места в индуизма. После се качваме на електрически рикши и навлизаме в старите улички зад гхатите. А когато денят започне да се оттегля, ще се качим на лодка. От водата ще наблюдаваме вечерната церемония аарти (Ganga Aarti) – огън, камбани, песнопения и стотици хора, събрани по стъпалата.',
        descriptionHighlights: [
          { term: 'Каши Вишванат (Kashi Vishwanath)' },
          { term: 'От водата ще наблюдаваме вечерната церемония аарти (Ganga Aarti)' },
        ],
        accommodation: 'Хотел във Варанаси',
        meals: ['закуска'],
      },
      {
        day: 12,
        title: 'Варанаси при изгрев',
        description:
          'Ако вечерта Варанаси е огън и движение, сутринта е нещо съвсем различно. Ще се качим на лодка още преди разсъмване и ще гледаме как слънцето изгрява над Ганг (Ganges). Градът тъкмо се събужда. По гхатите постепенно се появяват хора – някои за молитва, други за ритуал, трети просто за началото на новия ден. Водата е спокойна, звуците са малко, а от лодката всичко се вижда наведнъж. След закуска се отправяме към Сарнат (Sarnath) – само на около десет километра от Варанаси, но с напълно различна атмосфера. Тук, през V век пр.н.е., Буда изнася първата си проповед и поставя началото на учението, което по-късно ще стане будизъм. Ще видим Дхамек Ступа (Dhamek Stupa) – масивна цилиндрична структура от камък и тухла, разположена на мястото, свързано с първата проповед на Буда. Ще посетим и Чаукханди Ступа (Chaukhandi Stupa), както и Археологическия музей на Сарнат (Sarnath Archaeological Museum), който съхранява хиляди находки, открити в района, сред които е Лъвският капител на Ашока – скулптура от III век пр.н.е., която днес е част от националната емблема на Индия.',
        descriptionHighlights: [
          { term: 'Ганг (Ganges)' },
          { term: 'Сарнат (Sarnath)' },
          { term: 'Дхамек Ступа (Dhamek Stupa)' },
          { term: 'Археологическия музей на Сарнат (Sarnath Archaeological Museum)' },
        ],
        accommodation: 'Хотел във Варанаси',
        meals: ['закуска'],
      },
      {
        day: 13,
        title: 'Варанаси → Ню Делхи',
        description:
          'Днес се връщаме в Ню Делхи. Полет Варанаси – Ню Делхи с IndiGo 2321, 12:20–13:45 ч. / Economy. След пристигането ще се отправим към хотела. Това е последната ни вечер в Индия. Време е да забавим темпото, да си припомним последните дни и вероятно да открием, че вече имаме повече снимки, истории и вътрешни шеги, отколкото сме очаквали.',
        accommodation: 'Хотел в Ню Делхи',
        meals: ['закуска'],
      },
      {
        day: 14,
        title: 'До следващото пътуване',
        description:
          'Последна сутрин в Индия, преди да поемем обратно към България. Тръгваме си с усещането, че сме видели много повече от няколко известни места. Видяхме градове, които не си приличат. Срещнахме хора, които живеят с традиции, различни от нашите. Опитахме нови вкусове. Вървяхме по шумни улици и стояхме в тишината на древни градини. Видяхме Тадж Махал на живо и посрещнахме изгрева над Ганг. И може би това е едно от най-хубавите неща в Индия – че не можеш да я подредиш напълно в главата си. Можеш само да я преживееш. До следващото пътуване.',
        accommodation: null,
        meals: [],
      },
    ],
    gallery: [
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/08_taj_mahal_domes.webp`,
        alt: 'Куполите на Тадж Махал, Агра',
        width: 800,
        height: 1100,
      },
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/04_india_gate.webp`,
        alt: 'Портата на Индия (India Gate), Ню Делхи',
        width: 800,
        height: 1100,
      },
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/07_qutub_minar.webp`,
        alt: 'Кутуб Минар, Ню Делхи',
        width: 800,
        height: 1100,
      },
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/02_rickshaws_sunset.webp`,
        alt: 'Рикши по залез в Индия',
        width: 800,
        height: 1100,
      },
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/05_hawa_mahal_horses.webp`,
        alt: 'Хава Махал - Дворецът на ветровете, Джайпур',
        width: 1600,
        height: 1067,
      },
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/11_block_printing_woman.webp`,
        alt: 'Традиционен блокпечат с местна жена в Багру',
        width: 800,
        height: 1100,
      },
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/06_stepwell.webp`,
        alt: 'Стъпаловиден кладенец в Раджастан',
        width: 1600,
        height: 1067,
      },
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/03_henna_hand.webp`,
        alt: 'Рисуване с къна',
        width: 800,
        height: 1100,
      },
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/01_jahangiri_arch_interior.webp`,
        alt: 'Арка в Джахангири Махал, Агра Форт',
        width: 800,
        height: 1100,
      },
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/10_jahangiri_mahal_fort.webp`,
        alt: 'Джахангири Махал, Агра Форт',
        width: 1600,
        height: 901,
      },
      {
        src: `${AMELIA_INDIA_ASSET_BASE}/gallery/09_varanasi_ghats.webp`,
        alt: 'Гхатите на Варанаси край Ганг',
        width: 1600,
        height: 1067,
      },
    ],
    gallerySubtitle: 'Северна Индия - от розовите улици на Джайпур до изгрева над Ганг',
    faq: {
      heading: 'Често задавани въпроси за пътуването до Индия',
      intro: 'Практична информация преди да потеглиш за Северна Индия.',
      items: [
        {
          question: 'Какво прави това пътуване „само за жени“ и кой ще води групата?',
          answer: [
            'За нас разликата е преди всичко в атмосферата. Някои идват сами, други с приятелка, а след няколко дни вече сме компания от жени с общи интереси, избрали да преживеят точно тази дестинация заедно.',
            'Има неща, които друга жена разбира без обяснение - че си уморена, че днес просто искаш да си починеш в свободния следобед, че ти се говори за неща, които може би не би споделила в смесена група. И че, разбира се, ти трябва поне една свястна снимка.',
            'От София тръгвате заедно с представителка на Amelia Travel, а в Индия към групата се присъединява местна екскурзоводка, която познава страната отвъд туристическите маршрути.',
            'Единственото изключение са шофьорите на местния транспорт, които може да са мъже. Те са опитни и проверени професионалисти, но не са част от екипа, с който прекарвате дните си.',
            'Ако не си сигурна дали това е твоето пътуване, пиши ни. Ще го обсъдим.',
          ],
        },
        {
          question: 'На каква възраст са жените в групата?',
          answer: [
            'Между 20 и 65 години. За да пътуваш с жени на сходна възраст и в сходен етап от живота, всяко пътуване предлагаме в две дати - за групи 20-45 г. и 40-65 г.',
          ],
        },
        {
          question: 'Безопасно ли е да пътувам до Индия като жена?',
          answer: [
            'Да – и това е един от въпросите, заради които създадохме тази програма по този начин.',
            'Пътуваме в малка група жени, с представителка от Amelia Travel, която е с нас през цялото пътуване, и с местни водачи по маршрута. Транспортът е организиран от начало до край, а местният ни екип познава добре местата, през които ще преминаваме.',
            'Индия все пак е различна от Европа. Ще се обличаме по-скромно, ще внимаваме с вещите си и ще следваме препоръките на местния екип – същото, което бихме правили навсякъде, когато пътуваме.',
            'Ще има и моменти за самостоятелни разходки, но никога няма да се налага да бъдеш сама, ако не искаш.',
          ],
        },
        {
          question: 'Какъв е размерът на групата?',
          answer: [
            'Групата е до 16 жени, плюс представителка от Amelia Travel.',
            'Малката група не е случайна. С шестнайсет души се влиза в тесните улички на Стария Делхи, сяда се около една маса и се качва на една лодка. С четирийсет – не.',
          ],
        },
        {
          question: 'Подходящо ли е това пътуване, ако никога не съм била в Индия?',
          answer: [
            'Да. Програмата е създадена като първа среща със Северна Индия, но без да се опитваме да поберем цялата страна в две седмици.',
            'Ще видим Делхи, Джайпур, Агра и Варанаси – четири места с напълно различен характер. Ще имаме и големите забележителности, заради които идваш за първи път, и преживяванията между тях: блокпечат с местни жени, къна, кулинарна демонстрация, разходки с рикша и лодка по Ганг.',
            'Индия може да бъде интензивна. Затова не сме направили програма, в която просто тичаме от едно място към следващото.',
          ],
        },
        {
          question: 'Натоварена ли е програмата?',
          answer: [
            'Да, има дни с повече ходене, ранни сутрини и по-дълги трансфери. Все пак за 14 дни искаме да видим четири различни лица на Северна Индия.',
            'Но програмата има и по-бавни моменти – сутрешна йога, лодка по Ганг, свободна вечер във Варанаси, кулинарна вечер в Джайпур.',
            'Това не е почивка, в която прекарваш половината ден край басейна. Това е пътуване, в което си навън и преживяваш мястото.',
          ],
        },
        {
          question: 'Кога е най-подходящо да се пътува до Северна Индия?',
          answer: [
            'Пътуваме в края на по-хладния и сух сезон, който обикновено се смята за един от най-подходящите периоди за Северна Индия.',
            'През деня температурите обикновено са приятни за разглеждане, а сутрините и вечерите могат да бъдат прохладни. Особено рано сутрин, когато излизаме на лодка във Варанаси, ще оцениш нещо топло върху себе си.',
            'Затова: леки дрехи за деня, нещо с дълъг ръкав и един по-топъл слой за ранните сутрини.',
          ],
        },
        {
          question: 'Какво да облека в Индия?',
          answer: [
            'Не е необходимо да носиш традиционно индийско облекло. Леките и свободни дрехи са най-практичният избор.',
            'При посещенията на храмове и религиозни места е добре раменете и коленете да бъдат покрити. На някои места ще трябва да събуем обувките си, затова обувките, които се свалят лесно, са добра идея.',
            'И удобни обувки. Ще ни трябват.',
          ],
        },
        {
          question: 'Ще споделям ли стая?',
          answer: [
            'Цената е на човек в двойна стая.',
            'Ако пътуваш сама, ще те настаним с друга пътничка от групата – така всъщност се запознават много от хората при нас.',
            'Ако предпочиташ да имаш стаята за себе си, можеш да избереш единично настаняване срещу доплащане. Кажи ни при резервацията.',
          ],
        },
        {
          question: 'Трябва ли ми адаптер за контактите?',
          answer: [
            'Да, препоръчваме да си вземеш универсален адаптер. В Индия напрежението е 230 V, както в България, така че не ти трябва трансформатор, но контактите са различни.',
            'Нашите щепсели с две кръгли пина често влизат, но не във всички контакти и не винаги стабилно. Универсален адаптер с няколко входа е най-сигурният избор, а ако носиш няколко устройства, вземи и разклонител.',
          ],
        },
        {
          question: 'Може ли да се пие вода от чешмата?',
          answer: [
            'Не. В Индия водата от чешмата не е питейна, дори за чистене на зъби е по-добре да ползваш бутилирана.',
          ],
        },
        {
          question: 'Каква храна да очаквам и съобразявате ли се с хранителни режими?',
          answer: [
            'По този маршрут ще опиташ вкусовете на Северна Индия: топли лепешки (наан, роти, парата), леща (дал), сирене панир, зеленчукови къри и сладкиши като джалеби и кулфи. В Раджастан кухнята е по-наситена и е известна с ястия като дал баати чурма, а в Агра ще срещнеш и следи от могълската кухня. Във Варанаси храната е предимно вегетарианска и е част от местния начин на живот. Не всичко е люто, а можеш да поискаш по-слабо лютиво.',
            'Вегетарианските ястия са навсякъде, така че вегетарианките нямат проблем. Веганските и безглутеновите варианти също се намират, но изборът е по-малък и изискват предварителна уговорка. Съобразяваме се с хранителни режими и алергии: кажи ни при записването и ще го предадем на водача и на местния партньор.',
          ],
        },
        {
          question: 'Ами тоалетните по пътя?',
          answer: [
            'В хотелите и ресторантите всичко е както го очакваш.',
            'По маршрута обаче има дълги преходи с кола и седемчасово пътуване с влак, така че ще спираме на места, където понякога тоалетната е индийски тип – без седалка.',
            'Нашият съвет е прост: влажни кърпички, дезинфектант и малко тоалетна хартия в раницата.',
          ],
        },
        {
          question: 'Какво да очаквам от Варанаси?',
          answer: [
            'Варанаси вероятно ще бъде най-интензивната част от пътуването.',
            'Това е град, в който религията не е отделена от ежедневието. Ще видим хора, които се къпят и молят в Ганг, вечерната церемония аарти, тесните улички на Стария град и кремационните гхати.',
            'Тази част от програмата не е за всеки и предпочитаме да го кажем честно. Няма да се опитваме да направим Варанаси по-удобен или по-красив, отколкото е. Ще го видим такъв, какъвто е.',
          ],
        },
        {
          question: 'Ще видим ли кремация във Варанаси?',
          answer: [
            'Възможно е.',
            'Кремационните церемонии са част от ежедневието на града и са дълбоко свързани с индуистките вярвания.',
            'Ще преминаваме през тези места с уважение към хората и техните ритуали. В зоните на кремация снимането не е позволено.',
          ],
        },
        {
          question: 'Какво представлява разходката с лодка по Ганг?',
          answer: [
            'Ще имаме две много различни срещи с реката.',
            'Вечерта ще се качим на лодка, за да наблюдаваме церемонията Ганга Аарти (Ganga Aarti) от водата – огън, камбани, песнопения и стотици хора, събрани по гхатите.',
            'На следващата сутрин ще излезем отново с лодка, този път преди изгрев. Ще гледаме как Варанаси постепенно се събужда, докато слънцето изгрява над Ганг.',
          ],
        },
        {
          question: 'Какво представлява пътуването с влак от Агра до Варанаси?',
          answer: [
            'Влакът тръгва рано сутринта и пътуването продължава около седем часа.',
            'Ще пътуваме с климатизиран вагон и ще гледаме как Индия минава покрай прозореца – полета, села, малки гари, хора по пероните.',
            'Това е част от преживяването, а не просто начин да стигнем от Агра до Варанаси.',
          ],
        },
        {
          question: 'Ще имаме ли свободно време?',
          answer: [
            'Да, но това е организирано пътуване и програмата е сравнително наситена.',
            'Ще имаме моменти за кафе, пазаруване, самостоятелна разходка или просто почивка. Вечерта след пристигането във Варанаси например остава свободна, а последната ни вечер в Ню Делхи е по-спокойна.',
          ],
        },
        {
          question: 'Ще мога ли да пазарувам?',
          answer: [
            'Определено.',
            'В Делхи ще имаме възможност да разгледаме Janpath Market и пазарите на Стария Делхи. Джайпур е известен с текстилите, бижутата и занаятите си, а в Багру ще видим отблизо традиционния ръчен блокпечат.',
            'И ако си тръгнеш с повече шалове, бижута и дребни съкровища, отколкото си планирала – няма да сме изненадани.',
          ],
        },
        {
          question: 'Пари, карти и бакшиши?',
          answer: [
            'Валутата е индийска рупия.',
            'В хотели, по-големи ресторанти и магазини обикновено можеш да плащаш с карта, но на пазарите, при рикшите и в малките магазинчета ще ти трябва кеш. Затова е добре винаги да имаш малко рупии и дребни банкноти под ръка.',
            'Бакшишите са обичайна част от туристическите услуги в Индия. Ще ти кажем какви суми са подходящи за водачи, шофьори и други услуги, за да не се чудиш всеки път.',
          ],
        },
        {
          question: 'Нужна ли ми е виза?',
          answer: [
            'Да. За пътуването до Индия ще ти е необходима виза.',
            'Преди отпътуването ще ти изпратим информация кога и как се кандидатства и какви документи са необходими.',
          ],
        },
        {
          question: 'Нужно ли е да имам предишен опит с групови пътувания?',
          answer: [
            'Не.',
            'Не е необходимо да си била в Азия, да си пътувала сама или да си ходила на подобна организирана програма.',
            'По-важното е да си любопитна и да имаш готовност да приемеш, че Индия няма да се случва точно по европейския начин.',
            'Ще има шум, трафик, тълпи, крави по улиците, ранни сутрини и моменти, в които планът може да се промени.',
            'И точно това е част от пътуването.',
          ],
        },
      ],
    },
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Северна Индия отблизо | Amelia Travel',
      description:
        '14-дневно пътуване в Северна Индия: Ню Делхи, Джайпур, Агра и Варанаси - Тадж Махал, Чанд Баори, аарти на Ганг и блокпечат с жените от Багру.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/india-tour/',
    },
    departureReturn: {
      departure: 'Летище София',
      return: 'Летище София',
    },
  };
}

function createAmeliaSaudiArabiaTour(): TourDetailContent {
  const saudiArabiaHeroImage: TourImage = {
    src: `${AMELIA_SAUDI_ARABIA_ASSET_BASE}/saudi-arabia-hero.webp`,
    alt: 'Набатейска гробница, изсечена в скалата в Хегра, АлУла',
    width: 2000,
    height: 1250,
  };
  const saudiArabiaHighlightImage = (index: 1 | 2 | 3 | 4 | 5): TourImage => ({
    src: `${AMELIA_SAUDI_ARABIA_ASSET_BASE}/highlights/saudi-arabia-highlight-${index}.webp`,
    alt: 'Саудитска Арабия: Древност и модерност',
    width: 150,
    height: 150,
  });
  const portrait = (file: string, alt: string, height = 1100, width = 800): TourImage => ({
    src: `${AMELIA_SAUDI_ARABIA_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width,
    height,
  });
  const landscape = (file: string, alt: string): TourImage => ({
    src: `${AMELIA_SAUDI_ARABIA_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width: 1600,
    height: 1067,
  });

  return {
    id: 'amelia-saudi-arabia-tour',
    slug: 'saudi-arabia-tour',
    title: 'Саудитска Арабия: Древност и модерност',
    fitnessLevel: 'Easy',
    destination: {
      country: 'Саудитска Арабия',
      region: 'Рияд, АлУла, Медина, Джеда',
      startLocation: 'Рияд',
      endLocation: 'Рияд',
    },
    category: 'Само за жени',
    duration: {
      days: 9,
      nights: 8,
    },
    price: {
      amount: 2300,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 10,
      max: 16,
    },
    departures: [
      { date: '2027-01-29', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-11-05', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-11-19', ageGroupLabel: 'Група 40-65 г.' },
    ],
    departuresNote:
      'Организираме всяко пътуване в две дати, за да пътувате с жени на сходна възраст и в сходен етап от живота.',
    heroImage: saudiArabiaHeroImage,
    introduction: [
      'Саудитска Арабия е страна на контрасти, където древни цивилизации и вековни традиции се срещат с футуристични градове и бързо развиваща се модерна култура.',
      'По време на това пътуване ще преминем през различни лица на кралството – от динамичния Рияд до древните пейзажи на АлУла, свещената Медина и старата Джеда. Ще се докоснем до историята и културата на страната, ще опитаме традиционна саудитска кухня и ще открием как изглежда Саудитска Арабия днес – страна, която пази миналото си, но уверено гледа към бъдещето.',
      'Маршрутът е създаден за малка група и ни позволява да опознаем страната отвъд обичайните туристически маршрути – с местни гидове, частен транспорт и време за истинско потапяне в местната атмосфера.',
    ],
    highlights: [
      {
        title: {
          text: 'Хегра - първият обект в Саудитска Арабия, включен в списъка на ЮНЕСКО, с монументални гробници, изсечени директно в пясъчниковите скали.',
          linkText: '',
          link: '',
        },
        image: saudiArabiaHighlightImage(1),
      },
      {
        title: {
          text: 'АлУла - пустинни долини и причудливи скални образувания, които пазят следи от различни цивилизации.',
          linkText: '',
          link: '',
        },
        image: saudiArabiaHighlightImage(2),
      },
      {
        title: {
          text: 'Рияд - от панорамата на Sky Bridge до Дирия, родното място на първата Саудитска държава.',
          linkText: '',
          link: '',
        },
        image: saudiArabiaHighlightImage(3),
      },
      {
        title: {
          text: 'Ал Балад - историческият квартал на Джеда, и разходка по крайбрежието на Червено море.',
          linkText: '',
          link: '',
        },
        image: saudiArabiaHighlightImage(4),
      },
      {
        title: {
          text: 'Ферма за фурми и традиционна саудитска кухня.',
          linkText: '',
          link: '',
        },
        image: saudiArabiaHighlightImage(5),
      },
    ],
    included: [
      'Транспорт по време на пътуването, включително влаков билет и полети Рияд – АлУла и Джеда – Рияд',
      'Настаняване в двойна стая според описанието',
      'Храна според описанието (З – закуска, О – обяд, В – вечеря)',
      'Местни англоговорящи гидове',
      'Представител от Amelia Travel',
      'Входни такси за обектите, споменати в маршрута',
      'Стандартна медицинска застраховка',
    ],
    notIncluded: [
      'Полет от/до България',
      'Допълнителни екскурзии и такси за обекти, които не са споменати в описанието',
      'Храна, която не е спомената в описанието',
      'Застраховка „отмяна на пътуването“',
      'Доплащане за единична стая - 500 EUR',
      'Други услуги, които не са споменати',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Пристигане в Рияд',
        description:
          'След пристигането ни на международното летище King Khalid ще бъдем посрещнати от местните ни партньори за трансфер до хотела ни в Рияд. Столицата на Саудитска Арабия е първата ни среща със страната - град, в който съвременният облик на кралството се усеща най-силно. В зависимост от часа на пристигане ще имаме свободно време за почивка и първи впечатления от града.',
        descriptionHighlights: [{ term: 'King Khalid' }],
        accommodation: 'Хотел в Рияд',
        meals: [],
      },
      {
        day: 2,
        title: 'Рияд и околността',
        description:
          'Започваме деня с посещение на Националния музей на Саудитска Арабия, където ще направим първата си по-задълбочена среща с историята, културата и наследството на кралството. Музеят проследява развитието на Саудитска Арабия и ни дава контекст за местата, които ще откриваме през следващите дни. След това ще се насладим на традиционен саудитски обяд, преди да оставим градската среда зад гърба си и да се отправим към пустинята. Следобед ни очаква природната забележителност “Края на света” (Edge of the World) – впечатляващ природен пейзаж край Рияд, където отвесните скали се издигат над широкия пустинен хоризонт. Денят ще завърши с вечеря в пустинята, преди да се върнем обратно в Рияд.',
        descriptionHighlights: [
          { term: 'Националния музей на Саудитска Арабия' },
          { term: '“Края на света” (Edge of the World)' },
        ],
        accommodation: 'Хотел в Рияд',
        meals: ['закуска', 'обяд', 'вечеря'],
      },
      {
        day: 3,
        title: 'Рияд → АлУла',
        description:
          'Днес оставяме модерния Рияд и се отправяме към АлУла – едно от местата в Саудитска Арабия, където историята, природата и културата се срещат по особено впечатляващ начин. Разположена сред пустинни долини и причудливи скални образувания, АлУла е била важна спирка по древните търговски маршрути на Арабския полуостров. Днес районът съхранява следи от различни цивилизации, а древните археологически обекти се намират сред впечатляващи пустинни пейзажи. В зависимост от часа на пристигане и програмата ни ще имаме възможност да започнем да опознаваме района.',
        descriptionHighlights: [{ term: 'АлУла' }],
        accommodation: 'Местна къща за гости в АлУла',
        meals: ['закуска'],
      },
      {
        day: 4,
        title: 'АлУла',
        description:
          'Днес е посветен на природното и историческото наследство на АлУла. Ще започнем с Хегра – най-известният археологически обект в региона и първият обект в Саудитска Арабия, включен в списъка на ЮНЕСКО за световно наследство. Древният град е свързан с набатейската цивилизация и впечатлява с монументалните си гробници, изсечени директно в пясъчниковите скали. След това ще продължим към Дадан – древен археологически обект, който ни отвежда още по-назад във времето. Ще видим останките от древното селище и ще научим повече за цивилизациите, които са се развивали в този регион преди набатейската епоха. Следва Jabal Ikmah – място, известно със своите древни надписи, издълбани в скалите. Ще посетим и други забележителности в района според наличното време и разписанието на полетите, така че програмата да бъде максимално добре съобразена с организацията на пътуването.',
        descriptionHighlights: [{ term: 'Хегра' }, { term: 'Дадан' }, { term: 'Jabal Ikmah' }],
        accommodation: 'Местна къща за гости в АлУла',
        meals: ['закуска'],
      },
      {
        day: 5,
        title: 'АлУла → Медина',
        description:
          'Оставяме АлУла зад гърба си и се отправяме към Медина – един от най-значимите градове в Саудитска Арабия и едно от свещените места в исляма. Ще посетим джамията Куба и джамията Киблатайн, както и външните пространства около Джамията на Пророка (Ал-Масджид ан-Набауи) - второто най-свещено място в исляма, основано от самия пророк Мохамед, и служи като негов вечен дом и гробница. При подходящо време е предвидено и посещение на ферма за фурми - възможност да видим още една важна част от местната култура и ежедневие. *В Медина е задължително жените да носят хиджаб (кърпа, която да прикрива косата) и абая (дълга връхна дреха). Ще имате възможност да си ги купите на ден едно в Рияд.',
        descriptionHighlights: [
          { term: 'джамията Куба' },
          { term: 'джамията Киблатайн' },
          { term: 'Джамията на Пророка (Ал-Масджид ан-Набауи)' },
        ],
        accommodation: 'Хотел в Медина',
        meals: ['закуска'],
      },
      {
        day: 6,
        title: 'Медина → Джеда',
        description:
          'Днес сменяме религиозната атмосфера на Медина с крайбрежния град Джеда. Ще пътуваме с Haramain High-Speed Railway – високоскоростната железница, която свързва Медина и Джеда. След пристигането ни ще бъдем посрещнати от местния ни гид и ще започнем опознаването на града. Основен акцент ще бъде Ал Балад (Al-Balad) - историческият квартал на Джеда, където ще се разходим сред традиционна архитектура и старите части на града. Ще отделим време и за крайбрежната зона Jeddah Corniche - зашеметяваща 30-километрова крайбрежна ивица, разположена покрай Червено море. Районът предлага живописни пешеходни алеи, луксозни ресторанти и емблематични забележителности, сред които е и най-високият фонтан в света - „Крал Фахд“. Така в рамките на един ден ще видим още една страна на Саудитска Арабия - тази на историческия търговски град и живота край Червено море.',
        descriptionHighlights: [
          { term: 'Haramain High-Speed Railway' },
          { term: 'Ал Балад (Al-Balad)' },
          { term: 'Jeddah Corniche' },
          { term: '„Крал Фахд“' },
        ],
        accommodation: 'Хотел в Джеда',
        meals: ['закуска'],
      },
      {
        day: 7,
        title: 'Джеда → Рияд',
        description:
          'Днес отпътуваме с вътрешен полет от Джеда за Рияд. Ще бъдат организирани трансфери от хотела до летището в Джеда и от летището в Рияд до хотела. В зависимост от разписанието на полета ще имаме свободно време в Джеда или Рияд за самостоятелна разходка и опознаване на града.',
        accommodation: 'Хотел в Рияд',
        meals: ['закуска'],
      },
      {
        day: 8,
        title: 'Рияд',
        description:
          'Днес ще продължим с опознаването на Рияд, като ще съчетаем модерния облик на града с традиционната култура и история на Саудитска Арабия. Ще започнем с посещение на Sky Bridge, откъдето се открива впечатляваща панорамна гледка към града и неговия бързо развиващ се силует. Ще отделим време и за традиционните пазари, където ще можем да се потопим в местната атмосфера и да видим разнообразие от традиционни продукти, подправки, сувенири и изделия. След това ще продължим към Дирия – историческият район, считан за родното място на първата Саудитска държава. Ще се разходим сред реставрираните традиционни постройки и тесни улички и ще научим повече за историята и културното наследство на региона.',
        descriptionHighlights: [{ term: 'Sky Bridge' }, { term: 'Дирия' }],
        accommodation: 'Хотел в Рияд',
        meals: ['закуска'],
      },
      {
        day: 9,
        title: 'Заминаване',
        description: 'Трансфер до летището за полет за връщане.',
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    gallery: [
      portrait(
        '01_qasr_al_farid_hegra',
        'Монументална гробница, изсечена в самостоятелна скала, Хегра, АлУла',
      ),
      landscape('02_riyadh_skyline', 'Небостъргачи в Рияд'),
      portrait('03_al_balad_alley_dusk', 'Улица в историческия квартал Ал Балад, Джеда, по залез'),
      landscape('04_elephant_rock_alula', 'Скалата „Слонът“ (Jabal AlFil) край АлУла'),
      portrait('05_medina_mosque_palms', 'Бяла джамия с минарета и палми в Медина'),
      portrait('06_jeddah_al_balad_street', 'Традиционни къщи с дървени еркери в Ал Балад, Джеда'),
      landscape('07_edge_of_the_world', '„Краят на света“ (Edge of the World) край Рияд'),
      portrait('08_hegra_rock_tombs', 'Скални гробници с издълбани фасади, Хегра, АлУла'),
      portrait(
        '09_maraya_mirror_alula',
        'Огледалната сграда Maraya в АлУла, отразяваща пустинните скали',
      ),
      landscape('10_dates_market', 'Фурми и сушени плодове на традиционен пазар'),
      portrait(
        '11_prophets_mosque_medina',
        'Джамията на Пророка в Медина, видяна през орнаментна решетка',
      ),
      landscape('12_floating_mosque_jeddah', 'Джамия на брега на Червено море, Джеда'),
      portrait('13_alula_desert', 'Пустинен пейзаж със скални формации край АлУла'),
      portrait('14_traditional_dress', 'Жена в традиционно саудитско облекло', 980, 713),
      landscape('15_al_balad_roshan_windows', 'Дървени еркери и прозорци в Ал Балад, Джеда'),
      portrait(
        '16_maraya_alula_desert',
        'Пустинята край АлУла, отразена в огледалната сграда Maraya',
      ),
    ],
    faq: {
      heading: 'Често задавани въпроси за Саудитска Арабия',
      intro: 'Практична информация преди да потеглиш за Саудитска Арабия.',
      items: [
        {
          question: 'Нужна ли ми е виза за Саудитска Арабия?',
          answer: [
            'Да. Българските граждани могат да получат електронна виза (eVisa) онлайн преди пътуването. Преди отпътуването ще ви дадем необходимата информация и насоки за кандидатстването.',
          ],
        },
        {
          question: 'Как трябва да се обличам?',
          answer: [
            'Саудитска Арабия е мюсюлманска държава и е важно да се обличаме скромно и уважително, съобразявайки се с местната култура.',
            'За жените не е задължително да носят хиджаб или абая в по-голямата част от страната. Препоръчваме дрехи, които покриват раменете и стигат до глезените, както и да не са прекалено прилепнали или прозрачни.',
            'Изключение е Медина, където жените трябва да носят хиджаб и абая в целия град. Ще ви дадем повече информация и насоки как да се подготвите за посещението.',
          ],
        },
        {
          question: 'Трябва ли да нося абая през цялото време?',
          answer: [
            'Не. Извън Медина абаята не е задължителна за туристки. Въпреки това е важно облеклото ни да бъде скромно и уважително.',
            'В Медина обаче абаята и хиджабът са задължителни за жените.',
          ],
        },
        {
          question: 'Мога ли да посещавам джамии?',
          answer: [
            'Достъпът зависи от конкретното място.',
            'В Медина има джамии и религиозни обекти, в които немюсюлмани не могат да влизат. В тези случаи ще ги разглеждаме само отвън, като спазваме местните правила и показваме уважение към религиозната и местната култура.',
            'Въпреки това сме избрали да включим тези места в програмата, защото те са важна част от историята и културата на Саудитска Арабия.',
          ],
        },
        {
          question: 'Има ли отделни места за мъже и жени?',
          answer: [
            'В някои по-традиционни ресторанти и заведения може да има отделни секции за жени и мъже или семейни пространства. Това е част от местната култура и ще се съобразяваме с правилата на всяко място.',
          ],
        },
        {
          question: 'Мога ли да пътувам спокойно като жена?',
          answer: [
            'Да. Жените могат да пътуват и да се движат свободно в Саудитска Арабия. По време на нашето пътуване ще бъдем заедно като група и ще ви помагаме да се ориентирате в местните обичаи и правила.',
          ],
        },
        {
          question: 'Как трябва да се държа на религиозни места?',
          answer: [
            'Най-важното е да подхождаме с уважение. На религиозни места е необходимо да спазваме изискванията за облекло, поведение и достъп.',
            'Ако дадено място не може да бъде посетено отвътре, ще го разгледаме отвън, без да нарушаваме местните правила.',
          ],
        },
        {
          question: 'Мога ли да снимам местните хора?',
          answer: [
            'Препоръчваме винаги да поискате разрешение, преди да снимате човек отблизо. Особено важно е да бъдем внимателни при фотографиране на жени, деца и хора по време на молитва.',
          ],
        },
        {
          question: 'Мога ли да снимам навсякъде?',
          answer: [
            'Не винаги. На някои религиозни и други чувствителни места фотографирането може да бъде ограничено или забранено.',
            'Ще ви казваме кога е необходимо да се съобразим с конкретни ограничения. Когато пътуваме в друга култура, за нас е важно уважението към местните правила да бъде на първо място.',
          ],
        },
        {
          question: 'Разрешен ли е алкохолът?',
          answer: [
            'Не. Алкохолът е забранен в Саудитска Арабия и не се продава в ресторанти и магазини. Не трябва да носите алкохол със себе си.',
          ],
        },
        {
          question: 'Саудитска Арабия много различна ли е от останалите дестинации?',
          answer: [
            'Да - и именно това е част от причината да я изберем.',
            'Саудитска Арабия има култура, традиции и религиозни обичаи, които могат да бъдат различни от всичко, с което сме свикнали. Затова не искаме да пътуваме с очакването страната да бъде като Европа, а да я опознаем такава, каквато е.',
            'Ще ви помагаме да разбирате местните обичаи и да се чувствате спокойни, докато откриваме заедно историята, архитектурата, природата и ежедневието на страната.',
          ],
        },
      ],
    },
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Саудитска Арабия: Древност и модерност | Amelia Travel',
      description:
        '9-дневно пътуване в малка група до Саудитска Арабия: Рияд, АлУла и Хегра, Медина и Джеда - с местни гидове и частен транспорт.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/saudi-arabia-tour/',
    },
    departureReturn: {
      departure: 'Рияд',
      return: 'Рияд',
    },
  };
}

function createAmeliaArmeniaTour(): TourDetailContent {
  const armeniaHighlightImage = (index: 1 | 2 | 3 | 4, alt: string): TourImage => ({
    src: `${AMELIA_ARMENIA_ASSET_BASE}/highlights/armenia-highlight-${index}.webp`,
    alt,
    width: 300,
    height: 300,
  });
  const portrait = (file: string, alt: string): TourImage => ({
    src: `${AMELIA_ARMENIA_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width: 800,
    height: 1100,
  });
  const landscape = (file: string, alt: string): TourImage => ({
    src: `${AMELIA_ARMENIA_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width: 1600,
    height: 1067,
  });

  return {
    id: 'amelia-armenia-tour',
    slug: 'armenia-tour',
    title: 'Армения - манастири, вино и планински езера',
    fitnessLevel: 'Easy',
    destination: {
      country: 'Армения',
      region: 'Ереван, Котайк, Вайоц Дзор, Севан, Дилижан',
      startLocation: 'Ереван',
      endLocation: 'Ереван',
    },
    category: 'Само за жени',
    duration: {
      days: 6,
      nights: 5,
    },
    price: {
      amount: 850,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 7,
      max: 16,
    },
    departures: [
      { date: '2027-04-17', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-05-22', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-09-04', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-09-11', ageGroupLabel: 'Група 40-65 г.' },
    ],
    departuresNote:
      'Организираме всяко пътуване в две дати, за да пътувате с жени на сходна възраст и в сходен етап от живота.',
    heroImage: {
      src: `${AMELIA_ARMENIA_ASSET_BASE}/armenia-hero.webp`,
      alt: 'Манастирът Хор Вирап в подножието на Арарат',
      width: 2000,
      height: 1250,
      objectPosition: 'center 85%',
    },
    introduction: [
      'Армения е страна на древни манастири, вулканични скали и едни от най-старите винени традиции в света. Столицата Ереван е град със спокоен ритъм, театри, кафенета и сгради от розов туф, а отвъд него започват червените скали на Вайоц Дзор и горите около Дилижан.',
      'В рамките на шест дни ще преминем от манастира Хор Вирап в подножието на Арарат до брега на езерото Севан, ще приготвим традиционен лаваш и ще опитаме подбрани арменски вина.',
    ],
    highlights: [
      {
        title: {
          text: 'Дегустация на подбрани арменски вина.',
          linkText: '',
          link: '',
        },
        image: armeniaHighlightImage(1, 'Винарна с бутилки арменско вино'),
      },
      {
        title: {
          text: 'Работилница за приготвяне на традиционен арменски лаваш.',
          linkText: '',
          link: '',
        },
        image: armeniaHighlightImage(2, 'Приготвяне на традиционен арменски лаваш'),
      },
      {
        title: {
          text: 'Манастирът Хор Вирап в подножието на Арарат – едно от най-свещените места в Армения.',
          linkText: '',
          link: '',
        },
        image: armeniaHighlightImage(3, 'Манастирът Хор Вирап пред заснежения Арарат'),
      },
      {
        title: {
          text: 'Езерото Севан и манастирът Севанаванк над брега му.',
          linkText: '',
          link: '',
        },
        image: armeniaHighlightImage(4, 'Брегът на езерото Севан'),
      },
    ],
    included: [
      'Настаняване в хотел в Ереван, 5 нощувки',
      'Трансфери летище – хотел – летище',
      'Транспорт с комфортен автомобил по време на пътуването',
      'Местен сертифициран екскурзовод на английски',
      'Всички дейности, описани в програмата, включително работилница за лаваш и една дегустация на вино в близост до Дилижан',
      'Входни такси за включените обекти',
      'Хранене, както е описано в програмата',
      'Представител на Amelia Travel',
      'Медицинска застраховка',
    ],
    notIncluded: [
      'Самолетни билети',
      'Хранене, което не е описано в програмата',
      'Доплащане за единична стая – 200 евро',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Пристигане в Ереван',
        description:
          'Пристигане в Ереван и трансфер до хотела. Свободно време за разходка според часа на пристигане.',
        accommodation: 'Хотел в Ереван',
        meals: [],
      },
      {
        day: 2,
        title: 'Обиколка на Ереван',
        description:
          'Днес ще се запознаем с арменската история и култура с обиколка на столицата Ереван - град със спокоен ритъм, театри, кафенета и сгради от розов туф. Ще посетим Матенадаран, където се пазят древни ръкописи и илюстровани страници с историята на страната. Свободно време вечерта или вечеря в традиционен ресторант.',
        descriptionHighlights: [{ term: 'Матенадаран' }],
        accommodation: 'Хотел в Ереван',
        meals: ['закуска'],
      },
      {
        day: 3,
        title: 'Гарни, Гегард и „Симфонията на камъните“',
        description:
          'Денят е посветен на област Котайк. Започваме с античния храм Гарни, кацнал над дефилето на река Азат. Продължаваме към манастира Гегард, частично изсечен в скалата. След това се включваме в работилница за приготвяне на традиционен арменски лаваш. Завършваме при „Симфонията на камъните“ – природен феномен от вулканични колони, които напомнят огромен каменен музикален орган. Връщаме се обратно в Ереван за нощувка.',
        descriptionHighlights: [
          { term: 'храм Гарни' },
          { term: 'манастира Гегард' },
          { term: '„Симфонията на камъните“' },
        ],
        accommodation: 'Хотел в Ереван',
        meals: ['закуска'],
      },
      {
        day: 4,
        title: 'Виненият регион Вайоц Дзор',
        description:
          'Първата спирка е манастирът Хор Вирап в подножието на Арарат – едно от най-свещените места в Армения. Оттам поемаме по стария Път на коприната към Вайоц Дзор. Посещаваме пещерата Арени-1, където е открита една от най-старите винарни в света, и манастира Нораванк сред червени скали.',
        descriptionHighlights: [
          { term: 'Хор Вирап' },
          { term: 'Арени-1' },
          { term: 'манастира Нораванк' },
        ],
        accommodation: 'Хотел в Ереван',
        meals: ['закуска'],
      },
      {
        day: 5,
        title: 'Езерото Севан и зеленият Дилижан',
        description:
          'По-спокоен ден сред вода, гори и свеж въздух. Посещаваме езерото Севан и манастира Севанаванк над брега му. Продължаваме към малкия град Дилижан и манастира Агарцин, скрит сред гората. Денят завършва с дегустация на подбрани арменски вина в местна винарна.',
        descriptionHighlights: [
          { term: 'езерото Севан' },
          { term: 'манастира Севанаванк' },
          { term: 'Дилижан' },
          { term: 'манастира Агарцин' },
        ],
        accommodation: 'Хотел в Ереван',
        meals: ['закуска'],
      },
      {
        day: 6,
        title: 'Довиждане, Армения!',
        description:
          'Свободно време в зависимост от разписанието на полета за последна разходка и пазаруване на сувенири – ръчно изработена керамика, дърворезба, текстил и местни подаръци. След това трансфер до летището и отпътуване с ярки спомени от Армения.',
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    gallery: [
      portrait('01_sevanavank_path', 'Каменна пътека към манастира Севанаванк'),
      landscape('02_khor_virap_ararat', 'Манастирът Хор Вирап пред заснежения Арарат'),
      portrait('03_lavash_baking', 'Приготвяне на традиционен арменски лаваш'),
      landscape('04_yerevan_ararat_dusk', 'Ереван по здрач с Арарат на хоризонта'),
      portrait(
        '05_geghard_rock_carvings',
        'Каменни кръстове, издълбани в скалата при манастира Гегард',
      ),
      landscape('06_garni_temple', 'Античният храм Гарни'),
      portrait('07_symphony_of_stones', 'Вулканичните колони на „Симфонията на камъните“'),
      landscape('08_sevanavank_lake', 'Манастирът Севанаванк над езерото Севан'),
      portrait('09_wine_cellar', 'Винарна с бутилки арменско вино'),
      landscape('10_symphony_basalt', 'Базалтови колони при „Симфонията на камъните“'),
      portrait('11_cascade_yerevan', 'Каскадата в Ереван'),
      landscape('12_republic_square', 'Площад „Република“ в Ереван, със сгради от розов туф'),
      portrait('13_garni_lawn', 'Храмът Гарни и зелената морава пред него'),
      landscape('14_lake_sevan', 'Брегът на езерото Севан'),
      portrait('15_sculptures_reflection', 'Съвременни скулптури, отразени във водата'),
      landscape('16_sevanavank_horse', 'Бял кон пред църква на Севанаванк'),
      landscape('17_painted_ceramics', 'Ръчно рисувана арменска керамика'),
    ],
    faq: {
      heading: 'Често задавани въпроси – Армения: манастири, вино и планински езера',
      intro: 'Практична информация преди да потеглиш за Армения.',
      items: [
        {
          question: 'Трябва ли ми виза за Армения?',
          answer: [
            'Не, българските граждани с валиден паспорт могат да влизат и да пребивават в Армения без виза до 180 дни в рамките на една година. С лична карта не можете да пътувате, трябва ви международен паспорт. Препоръчваме паспортът да е валиден поне 6 месеца след датата на връщане и да не е повреден. Ако използвате друг паспорт е важно да проверите визовите изисквания предварително.',
          ],
        },
        {
          question: 'Помагате ли с резервиране на самолетни билети?',
          answer: [
            'Билетите не са включени в цената и всеки участник ги купува сам. След като потвърдите участието си, ще ви изпратим препоръчителни полети и часове. Ако имате нужда, ще ви помогнем и с избора и резервацията на полет. Съветваме ви да не купувате билети, преди групата да е потвърдена.',
          ],
        },
        {
          question: 'Какви разходи не са включени и трябва да планирам?',
          answer: [
            'Най-големият допълнителен разход е самолетният билет до Ереван и обратно. Ако искате самостоятелна стая, има доплащане като сумата е спомената в програмата. Храненията извън описаните в програмата плащате сами. Обяд или вечеря в ресторант в Ереван обикновено струва около 15-25 евро на човек. Предвидете и бакшиши за шофьора, екскурзовода и в ресторантите. В ресторантите е прието около 10%, но често таксата за обслужване вече е включена в сметката. Добре е да заделите пари и за сувенири като коняк, вино, килими и сушени плодове. Армения не е в ЕС и роумингът е скъп, затова е по-изгодно да си купите местна SIM карта или eSIM. Ако желаете, можете да сключите застраховка „Отмяна на пътуване“, защото е включена само медицинската.',
          ],
        },
        {
          question: 'Каква валута се използва?',
          answer: [
            'Валутата е арменски драм (AMD). В Ереван картите се приемат почти навсякъде. За пазарите, малките магазини и по-малките градове е добре да носите малко кеш. Евро се обменя лесно в обменните бюра.',
          ],
        },
        {
          question: 'Какъв е климатът по време на пътуването?',
          answer: [
            'През април е пролет. Денем е около 15-20°C, сутрин и вечер е хладно, около 5-8°C, и са възможни превалявания. Май е приятен и зелен месец, с около 20-25°C през деня и около 12°C вечер, понякога с кратки дъждове. През септември е топло и слънчево. В Ереван денем е около 25-30°C, а вечер около 15°C. Това е и сезонът на гроздето и виното. Езерото Севан е на около 1900 м надморска височина, а Дилижан е на около 1500 м. Там е с 8-10°C по-хладно, отколкото в Ереван, и често духа вятър, дори когато в града е топло.',
          ],
        },
        {
          question: 'Какво да взема в багажа?',
          answer: [
            'Най-важни са паспортът, банковата карта и малко кеш в евро. Вземете удобни затворени обувки, защото в манастирите ще ходите по камениста настилка и стълби. Обличайте се на пластове: тениски, лек пуловер или поларено горнище и ветровка. През април и май вземете и по-топло яке за Севан. За посещенията на църкви и манастири ще ви трябват шал или кърпа за глава и дреха, която покрива раменете и коленете. В арменските църкви жените традиционно покриват главата си. Слънцето на тази надморска височина е силно, особено през септември, затова вземете слънчеви очила, шапка и слънцезащитен крем. През пролетта ще ви е полезен малък чадър или дъждобран. Вземете личните си лекарства, както и нещо за стомах или за прилошаване при пътуване, ако ви е нужно. Адаптер не ви трябва, защото контактите са като в България. За дневните екскурзии ще ви е удобна малка раница. Оставете и място в куфара за вино, коняк и сувенири.',
          ],
        },
        {
          question: 'Натоварена ли е програмата физически?',
          answer: [
            'Не, натоварването е леко. При манастирите има кратко ходене по неравен терен и стълби, но не се изисква специална подготовка.',
          ],
        },
        {
          question: 'Безопасно ли е в Армения?',
          answer: [
            'Ереван и туристическите места по маршрута са спокойни и безопасни. МВнР препоръчва да се избягва районът на границата с Азербайджан, а нашият маршрут не минава оттам.',
          ],
        },
      ],
    },
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Армения - манастири, вино и планински езера | Amelia Travel',
      description:
        '6-дневно пътуване до Армения: Ереван, Гарни и Гегард, виненият регион Вайоц Дзор, езерото Севан и Дилижан - с дегустация на вино и работилница за лаваш.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/armenia-tour/',
    },
    departureReturn: {
      departure: 'Ереван',
      return: 'Ереван',
    },
  };
}

function createAmeliaPeruTour(): TourDetailContent {
  const peruHighlightImage = (index: 1 | 2 | 3 | 4 | 5 | 6, alt: string): TourImage => ({
    src: `${AMELIA_PERU_ASSET_BASE}/highlights/peru-highlight-${index}.webp`,
    alt,
    width: 300,
    height: 300,
  });
  const photo = (file: string, alt: string, width: number, height: number): TourImage => ({
    src: `${AMELIA_PERU_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width,
    height,
  });

  return {
    id: 'amelia-peru-tour',
    slug: 'peru-tour',
    title: 'Перу – по пътя на инките',
    fitnessLevel: 'Moderate',
    fitnessLevelNote: 'голяма надморска височина',
    destination: {
      country: 'Перу',
      region: 'Лима, Куско, Свещената долина, Мачу Пикчу, езерото Титикака',
      startLocation: 'Лима',
      endLocation: 'Лима',
    },
    category: 'Само за жени',
    duration: {
      days: 9,
      nights: 8,
    },
    price: {
      amount: 2100,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 8,
      max: 16,
    },
    departures: [
      { date: '2027-09-21', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-10-05', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2028-04-08', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2028-04-22', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2028-10-07', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2028-10-21', ageGroupLabel: 'Група 40-65 г.' },
    ],
    // The headline price is the 2027 one; 2028 departures cost more.
    departureNotes: {
      '2027-09-21': 'EUR2100',
      '2027-10-05': 'EUR2100',
      '2028-04-08': 'EUR2300',
      '2028-04-22': 'EUR2300',
      '2028-10-07': 'EUR2300',
      '2028-10-21': 'EUR2300',
    },
    departuresNote:
      'Организираме всяко пътуване в две дати, за да пътувате с жени на сходна възраст и в сходен етап от живота.',
    heroImage: {
      src: `${AMELIA_PERU_ASSET_BASE}/peru-hero.webp`,
      alt: 'Мачу Пикчу сред облаци',
      width: 2560,
      height: 1183,
      objectPosition: 'center 60%',
    },
    introduction: [
      'Перу е земята на инките – империя, която само за век се разпространява по целите Анди и оставя след себе си градове, пътища и храмове от камък. Испанците издигат катедралите си върху техните основи и така се ражда смесицата, която усещаш на всяка крачка.',
      'Мачу Пикчу е сърцето на това пътуване. Градът, скрит високо в планината и показан на света едва през 1911 г., и днес изглежда недосегаем – каменни тераси и храмове, заобиколени от върхове, които се крият в облаците.',
      'Перу е и жива култура – тъкачки, които предават шарките си от поколение на поколение, шарени пазари и общности, които и днес говорят кечуа. А природата е невероятна: заснежени върхове на Андите, зелени долини по поречието на Урубамба, екваториални гори и синевата на Титикака на почти 4000 метра височина.',
    ],
    highlights: [
      {
        title: {
          text: 'Мачу Пикчу – изгубеният град на инките. Разходи се с гид сред храмовете, терасите и церемониалните площади на едно от чудесата на света.',
          linkText: '',
          link: '',
        },
        image: peruHighlightImage(1, 'Лама пред Мачу Пикчу'),
      },
      {
        title: {
          text: 'Свещената долина – Марас, Морай и Чинчеро. Хилядите солни басейни на Марас, кръговите тераси на Морай и тъкачките, които пазят древните традиции на Чинчеро.',
          linkText: '',
          link: '',
        },
        image: peruHighlightImage(2, 'Солните басейни на Марас'),
      },
      {
        title: {
          text: 'Влакът до Агуас Калиентес. По поречието на река Урубамба, през планини и екваториални гори.',
          linkText: '',
          link: '',
        },
        image: peruHighlightImage(3, 'Планини и облаци над долината на Урубамба'),
      },
      {
        title: {
          text: 'Куско – древната столица на инките. Храмът на Слънцето Кориканча и колониалните улички на историческия център, построени върху инкски основи.',
          linkText: '',
          link: '',
        },
        image: peruHighlightImage(4, 'Църквата „Ла Компания“ в Куско'),
      },
      {
        title: {
          text: 'Езерото Титикака – островите Урос и Такиле. Плаващи острови от тръстика и остров, прославен с текстилното си изкуство.',
          linkText: '',
          link: '',
        },
        image: peruHighlightImage(5, 'Тръстикови лодки на езерото Титикака'),
      },
      {
        title: {
          text: 'Писко вечер в Куско. Дегустация и приготвяне на коктейли с националната напитка на Перу.',
          linkText: '',
          link: '',
        },
        image: peruHighlightImage(6, 'Колониални балкони в Куско'),
      },
    ],
    included: [
      'Настаняване в двойна стая в местни хотели 3* и къщи за гости',
      'Вътрешни полети Лима – Куско и Хулиака (Пуно) – Лима',
      'Наземен транспорт според програмата',
      'Местни гидове',
      'Входни такси за Мачу Пикчу и за посочените обекти',
      '8 закуски и 3 обяда (в Свещената долина, по пътя Куско – Пуно и на езерото Титикака)',
      'Представителка на Amelia Travel при минимум 8 участнички',
      'Медицинска застраховка',
    ],
    notIncluded: [
      'Международни полети София – Лима – София',
      'Хранения извън описаните в програмата',
      'Допълнителни дейности и свързаните с тях такси',
      'Застраховка „Отмяна на пътуване“',
      'Доплащане за единична стая - 350 EUR',
      'Всичко, което не е изрично посочено като включено',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Лима – добре дошла в Перу',
        description:
          'На международното летище в Лима ни посреща наш представител и ни отвежда с частен трансфер до хотела. В зависимост от часа на пристигане – разходка из Лима с гид или свободно време за почивка след дългия полет. Основана през 1535 г. и наричана някога „Градът на кралете“, перуанската столица се простира върху скали над Тихия океан, а кухнята ѝ е сред най-известните в Латинска Америка.',
        accommodation: 'Нощувка в Лима',
        meals: [],
      },
      {
        day: 2,
        title: 'Лима – Куско – имперският град и писко вечер',
        description:
          'Сутринта летим за Куско – древната столица на инките, разположена на около 3400 метра надморска височина. След пристигането тръгваме на разходка с гид из имперския град. Започваме от Кориканча – древният Храм на Слънцето, чиито стени някога били покрити със златни плочи. Върху основите му испанците издигат манастира „Санто Доминго“ и днес двете епохи стоят една върху друга. Продължаваме през историческия център и красивите колониални улички, където балконите и дворовете от испанско време се опират на инкски зидове от камъни, напаснати без хоросан. Посещаваме и традиционна ферма за алпаки – животните, чиято мека вълна облича хората в Андите от хилядолетия. Следва свободно време за разходка и пазаруване на местни занаятчийски изделия. Вечерта ни очаква писко изживяване – дегустация и работилница за коктейли с националната напитка на Перу. Писко е напитка, подобна на гроздовата ракия. Прави се в Перу още от колониално време и е в основата на прочутия коктейл „Писко сауър“.',
        descriptionHighlights: [{ term: 'Кориканча' }, { term: 'писко изживяване' }],
        accommodation: 'Нощувка в Куско',
        meals: ['закуска'],
      },
      {
        day: 3,
        title: 'Свещената долина – Чинчеро, Марас и Морай',
        description:
          'Ден, посветен на културните и природни чудеса на Свещената долина. В Чинчеро се запознаваме с местни тъкачни семейства, които пазят древните текстилни традиции. Тук вълната и днес се преде на ръка и се багри с растения, минерали и кохинил – малко насекомо, което дава наситеното червено на андските тъкани. Продължаваме към впечатляващите солници на Марас – хиляди традиционни солни басейни по склона на планината. Пълнят се от солен подземен извор и се поддържат от местните семейства, които добиват солта на ръка така, както се е правело още преди инките. След това посещаваме Морай – инкска земеделска лаборатория с кръгови тераси. Смята се, че тук инките са изпробвали как растат различни култури, защото температурата се променя осезаемо от най-горната до най-долната тераса. Обядваме с традиционни ястия, приготвени от местна общност – истински вкус на Андите. Денят завършва в Олянтайтамбо – чаровно инкско градче със забележителна архитектура. То е сред малкото места, запазили първоначалния си инкски градски план – с тесни каменни улички, водни канали и огромни тераси над тях.',
        descriptionHighlights: [
          { term: 'Чинчеро' },
          { term: 'солници на Марас' },
          { term: 'Морай' },
          { term: 'Олянтайтамбо' },
        ],
        accommodation: 'Нощувка в Олянтайтамбо',
        meals: ['закуска', 'обяд'],
      },
      {
        day: 4,
        title: 'Влакът до Мачу Пикчу Пуебло',
        description:
          'Качваме се на живописния влак за Мачу Пикчу Пуебло (Агуас Калиентес). Пътят следва река Урубамба през зелени планини и екваториални гори, с гледки към Свещената долина. Колкото по-надолу слизаме, толкова по-топъл и влажен става въздухът, а сухите андски склонове постепенно отстъпват място на гъста зеленина, папрати и орхидеи. След пристигането – трансфер до хотела и свободно време до края на деня. Агуас Калиентес е малко градче, сгушено между стръмни склонове в подножието на Мачу Пикчу, а името му означава „топли води“ – заради минералните извори наблизо.',
        descriptionHighlights: [{ term: 'Мачу Пикчу Пуебло' }],
        accommodation: 'Нощувка в Агуас Калиентес',
        meals: ['закуска'],
      },
      {
        day: 5,
        title: 'Мачу Пикчу – завръщане в Куско',
        description:
          'Днес е денят на Мачу Пикчу – легендарният изгубен град на инките и едно от най-впечатляващите археологически чудеса в света. Построен през XV век, вероятно като имение на владетеля Пачакутек, градът е изоставен около столетие по-късно и остава скрит за света, докато Хайръм Бингам не го показва през 1911 г. Днес е обект от световното наследство на ЮНЕСКО и стои на около 2430 метра, на гребена между върховете Мачу Пикчу и Уайна Пикчу. С автобус се изкачваме до обекта и с гид разглеждаме храмовете, терасите, церемониалните площади и спиращите дъха гледки. Отблизо се вижда колко точно са напаснати камъните, а по терасите често пасат лами. След обиколката се връщаме в Агуас Калиентес и тръгваме с влака за Олянтайтамбо, откъдето с частен трансфер продължаваме до Куско.',
        descriptionHighlights: [{ term: 'Мачу Пикчу' }],
        accommodation: 'Нощувка в Куско',
        meals: ['закуска'],
      },
      {
        day: 6,
        title: 'Куско – Пуно – Пътят на Слънцето',
        description:
          'Целодневно пътуване от Куско до Пуно по прочутия Път на Слънцето – сред андски пейзажи и със спирки на важни културни и исторически места. Първо спираме в Андауайлияс – дом на прочутата „Сикстинска капела на Америка“, скромна отвън църква, чиито стени и таван са покрити със стенописи и позлата. Следва Ракчи – впечатляващ инкски археологически комплекс с храм, посветен на бога създател Виракоча, и редици кръгли каменни складове за храна. Минаваме и през прохода Ла Рая – най-високата точка по маршрута, на над 4300 метра, откъдето се откриват заснежени върхове и платото Алтиплано с пасящи алпаки. Последната спирка е музеят Пукара – с паметници на древната андска култура, процъфтявала тук векове преди инките и оставила каменни монолити и фина керамика. По пътя обядваме на традиционен бюфет. Вечерта пристигаме в Пуно и се настаняваме в хотела.',
        descriptionHighlights: [
          { term: 'Андауайлияс' },
          { term: 'Ракчи' },
          { term: 'прохода Ла Рая' },
          { term: 'музеят Пукара' },
        ],
        accommodation: 'Нощувка в Пуно',
        meals: ['закуска', 'обяд'],
      },
      {
        day: 7,
        title: 'Езерото Титикака – плаващите острови Урос и остров Такиле',
        description:
          'Целодневно приключение на Титикака – най-високото плавателно езеро в света. То лежи на около 3800 метра, на границата между Перу и Боливия, и според легендата от водите му се ражда първият инка. Започваме с плаващите острови Урос, изградени изцяло от тръстика тотора, където местните семейства пазят древните си традиции и уникален начин на живот. От същата тръстика са и къщите, и лодките им, а островите се подновяват непрекъснато с нови пластове, защото долните постепенно изгниват във водата. С лодка продължаваме към остров Такиле, прославен с традиционното си текстилно изкуство и панорамните гледки към езерото. Тук мъжете плетат, а жените тъкат, и по шарките и шапките може да се разбере кой е женен и какво място заема в общността. Текстилното изкуство на Такиле е признато от ЮНЕСКО за нематериално наследство на човечеството. Обядваме с местни ястия и научаваме повече за обичаите и живота на общността. Следобед се връщаме с лодка в Пуно.',
        descriptionHighlights: [{ term: 'плаващите острови Урос' }, { term: 'остров Такиле' }],
        accommodation: 'Нощувка в Пуно',
        meals: ['закуска', 'обяд'],
      },
      {
        day: 8,
        title: 'Пуно – Хулиака – Лима – разходка из столицата',
        description:
          'След закуска – трансфер до летището в Хулиака и полет за Лима. След пристигането тръгваме на разходка с гид из перуанската столица. Започваме с историческия център на Лима – обект от световното наследство на ЮНЕСКО, известен с резбованите си дървени балкони. На площад Пласа Майор, сърцето на града от основаването му през XVI век, разглеждаме колониалната архитектура, катедралата на Лима и Правителствения дворец (отвън). Завършваме в квартал Мирафлорес, където парковете и алеите следват ръба на скалите, с гледки към Тихия океан. В края на обиколката – трансфер до хотела.',
        descriptionHighlights: [
          { term: 'историческия център на Лима' },
          { term: 'Пласа Майор' },
          { term: 'Мирафлорес' },
        ],
        accommodation: 'Нощувка в Лима',
        meals: ['закуска'],
      },
      {
        day: 9,
        title: 'Отпътуване от Лима',
        description:
          'В уточнения час – частен трансфер до международното летище в Лима за полета към дома. Благодарим ти, че избра да опознаеш Перу с нас! Надяваме се да си тръгнеш с незабравими спомени и с нови приятелства.',
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    gallery: [
      photo('01_machu_picchu_llama', 'Лама пред Мачу Пикчу', 1300, 867),
      photo('02_chinchero_weaver', 'Жена с традиционно облекло преде вълна', 800, 1100),
      photo('03_uros_reed_boats', 'Тръстикови лодки край островите Урос на Титикака', 1300, 867),
      photo('04_cusco_church', 'Църквата „Ла Компания“ на главния площад в Куско', 1300, 867),
      photo('06_moray_terraces', 'Кръговите тераси на Морай', 1600, 1067),
      photo('05_maras_salt_pools', 'Солните басейни на Марас', 800, 1100),
      photo(
        '07_titicaca_puma_boat',
        'Традиционна лодка с глави на пуми на езерото Титикака',
        800,
        1100,
      ),
      photo('08_machu_picchu_mist', 'Каменните постройки на Мачу Пикчу в мъглата', 1600, 1067),
      photo('09_andean_women_llamas', 'Жени в традиционни носии с лама', 1300, 867),
      photo('10_andes_snow_peak', 'Село под заснежен връх в Андите', 1600, 1067),
      photo('12_cusco_plaza', 'Главният площад на Куско отвисоко', 1300, 867),
      photo('11_uros_reed_house', 'Тръстикова къща на островите Урос', 800, 1100),
      photo('13_machu_picchu_terraces', 'Постройки и тераси в Мачу Пикчу', 1300, 867),
      photo('14_moray_peaks', 'Терасите на Морай и върховете зад тях', 1600, 1067),
      photo('20_maras_mountains', 'Солниците на Марас сред планините', 800, 1100),
      photo('16_titicaca_shore', 'Лодка край тръстиковите острови на Титикака', 1600, 1067),
      photo('17_cusco_balconies', 'Колониални балкони в Куско', 1300, 867),
      photo('18_lima_plaza_mayor', 'Площад Пласа Майор в Лима', 1300, 867),
      photo('19_vicuna', 'Викуня на андското плато', 1600, 1067),
      photo('15_ground_loom', 'Жена тъче на земен стан', 1600, 1067),
      photo('21_altiplano', 'Андското плато и планинска верига', 1600, 1067),
    ],
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Перу – по пътя на инките | Amelia Travel',
      description:
        '9-дневно пътуване до Перу само за жени: Лима, Куско, Свещената долина, Мачу Пикчу и езерото Титикака - с влак до Агуас Калиентес и писко вечер в Куско.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/peru-tour/',
    },
    departureReturn: {
      departure: 'Летище Лима',
      return: 'Летище Лима',
    },
  };
}

function createAmeliaIstanbulTour(): TourDetailContent {
  const istanbulHighlightImage = (name: string, alt: string): TourImage => ({
    src: `${AMELIA_ISTANBUL_ASSET_BASE}/highlights/istanbul-${name}.webp`,
    alt,
    width: 300,
    height: 300,
  });
  const photo = (file: string, alt: string, width: number, height: number): TourImage => ({
    src: `${AMELIA_ISTANBUL_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width,
    height,
  });

  return {
    id: 'amelia-istanbul-tour',
    slug: 'istanbul-tour',
    title: 'Истанбул по женски: 8 март под светлините на Босфора',
    fitnessLevel: 'Easy',
    destination: {
      country: 'Турция',
      region: 'Истанбул – Султанахмет, „Света София“, „Топкапъ“, Балат, Босфора',
      startLocation: 'Истанбул',
      endLocation: 'Истанбул',
    },
    category: 'Само за жени',
    duration: {
      days: 5,
      nights: 4,
    },
    price: {
      amount: 585,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 10,
      max: 16,
    },
    departures: ['2027-03-05'],
    heroImage: {
      src: `${AMELIA_ISTANBUL_ASSET_BASE}/istanbul-hero.webp`,
      alt: 'Кулата Галата и чайки над покривите на Истанбул',
      width: 2560,
      height: 1183,
      // The tower stands left of centre: keep it in the phone slice (see HERO_MOBILE_ANCHOR_X in
      // the image generator) and its spire in the shallower desktop crop.
      objectPosition: '20% 15%',
    },
    introduction: [
      'За този 8 март решихме да подготвим нещо специално. Избрахме дестинация, която е съвсем близо до нас, но е от онези места, които преоткриваш при всяко завръщане: Истанбул.',
      'Подготвихме програмата така, че празникът ти да бъде истински, без бързане и с много красота. Сутрините са посветени на традиционни обиколки на забележителностите с екскурзовод на български език. Следобедите оставяме на теб. Подготвили сме списък с преживявания, от които избираш онова, което ще те накара да се почувстваш специална: традиционен турски хамам и масаж, фотосесия в женствена развята рокля с незабравима гледка към Босфора, уъркшоп за турско кафе и гледане на кафе, церемония на въртящите се дервиши и още.',
      'А празничната вечер посрещаме на круиз по Босфора, с вечеря под светлините на града, разпрострян на два континента.',
    ],
    highlights: [
      {
        title: {
          text: 'Султанахмет – сърцето на Стария град. Хиподрумът, Синята джамия и Цистерната Базилика с 336 мраморни колони и двете глави на Медуза.',
          linkText: '',
          link: '',
        },
        image: istanbulHighlightImage('sultanahmet', 'Колоните на Цистерната Базилика'),
      },
      {
        title: {
          text: 'Празнична вечер на 8 март. Круиз по Босфора с вечеря под светлините на града, разпрострян на два континента.',
          linkText: '',
          link: '',
        },
        image: istanbulHighlightImage('bosphorus-night', 'Мостът над Босфора през нощта'),
      },
      {
        title: {
          text: 'Фотосесия на покрив с гледка. В развята рокля на фона на минаретата и Босфора.',
          linkText: '',
          link: '',
        },
        image: istanbulHighlightImage(
          'rooftop-photoshoot',
          'Жена в развята рокля на покрив над Истанбул',
        ),
      },
      {
        title: {
          text: 'Уъркшоп за турско кафе. Приготвяне на кафе на джезве и гледане на кафе накрая.',
          linkText: '',
          link: '',
        },
        image: istanbulHighlightImage('turkish-coffee', 'Турско кафе, налято от джезве'),
      },
      {
        title: {
          text: 'Церемонията на въртящите се дервиши. Белите одежди, бавното въртене и звукът на тръстиковата флейта ней.',
          linkText: '',
          link: '',
        },
        image: istanbulHighlightImage('whirling-dervishes', 'Въртящи се дервиши в бели одежди'),
      },
    ],
    included: [
      'Настаняване в двойна стая в стандартен хотел със закуска',
      'Екскурзоводско обслужване по споменатия маршрут',
      'Трансфер по време на програмата',
      'Входни такси за Цистерната Базилика, двореца „Топкапъ“ и църквата „Свети Стефан“',
      'Вечеря и круиз по Босфора',
      'Представител на Amelia Travel',
      'Туристическа медицинска застраховка',
    ],
    notIncluded: [
      'Транспорт от/до Истанбул (самолетен билет около 100 EUR в двете посоки или самостоятелно организиран транспорт)',
      'Обяди и вечери (с изключение на вечерята на 8 март)',
      'Други входни такси освен споменатите',
      'Допълнителни турове извън програмата',
      'Активности по желание',
      'Застраховка „Отмяна на пътуване“',
      'Доплащане за единична стая - 90 EUR',
      'Всичко останало, което не е споменато като включено',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Добре дошла в Истанбул',
        description:
          'Пристигане на летището в Истанбул. Още по пътя към хотела ще усетиш мащаба на Истанбул: мегаполис с над 15 милиона жители, разпрострян по хълмовете от двете страни на Босфора. Ще прекосиш един от мостовете, които свързват Азия и Европа, а пред теб ще се появят първите силуети на минаретата. След настаняването вечерта е изцяло твоя. Можеш да се разходиш из уличките около хотела и да опиташ топъл симит или чаша ароматен турски чай от някое малко кафене. А можеш и просто да си починеш преди дните, които те очакват.',
        accommodation: 'Нощувка в Истанбул',
        meals: [],
      },
      {
        day: 2,
        title: 'Сърцето на Стария град',
        description:
          'Сутрин: пешеходна обиколка на Султанахмет. Денят започва в историческото ядро на Истанбул, което е част от световното наследство на ЮНЕСКО. На Хиподрума някога до 100 000 зрители са гледали надбягванията с колесници на Константинопол. Днес тук стои Египетският обелиск на фараона Тутмос III. Той е на повече от 3500 години, а йероглифите по него и до днес са ясни. Наблизо се издига Синята джамия, построена в началото на XVII век. Тя е една от малкото в света с шест минарета, а името си дължи на над 20 000 плочки в синьо и тюркоазено. Джамията е действащ храм, затова при влизане се изискват покрити рамене и колене и шал за главата. Обиколката завършва под земята, в Цистерната Базилика от VI век. Там 336 мраморни колони се отразяват в тиха вода, а в дъното ѝ ни очакват двете мистериозни глави на Медуза.',
        descriptionHighlights: [
          { term: 'пешеходна обиколка на Султанахмет' },
          { term: 'Хиподрума' },
          { term: 'Синята джамия' },
          { term: 'Цистерната Базилика' },
        ],
        extras: [
          {
            label: 'Следобед (по желание)',
            title: 'Уъркшоп за турско кафе',
            price: '35 EUR',
            description:
              'Турското кафе е ритуал, вписан в нематериалното наследство на ЮНЕСКО. Ще научиш как се приготвя истинското кафе на джезве, а накрая ще обърнеш чашката и ще разберем какво ти предсказва ☕',
          },
          {
            label: 'Вечер (по желание)',
            title: 'Шоу с въртящи се дервиши',
            price: '30 EUR',
            description:
              'Церемонията „сема“ на ордена Мевлеви води началото си от XIII век и е вдъхновена от поета мистик Руми. Белите одежди, бавното въртене и звукът на тръстиковата флейта ней създават почти медитативно преживяване.',
          },
        ],
        accommodation: 'Нощувка в Истанбул',
        meals: ['закуска'],
      },
      {
        day: 3,
        title: 'Дворцов блясък и традиционно СПА',
        description:
          'Денят ни започва с посещение на храм-паметника „Света София“. Построена от император Юстиниан през VI век, почти хиляда години това е най-голямата катедрала в християнския свят. Днес под 55-метровия ѝ купол византийските мозайки стоят редом с ислямска калиграфия. Продължаваме с посещение на двореца „Топкапъ“. Почти 400 години „Топкапъ“ е домът на османските султани. В Съкровищницата блестят кинжалът „Топкапъ“ и диамантът „Кашикчъ“, а от терасите се открива гледка към Босфора и Златния рог.',
        descriptionHighlights: [{ term: '„Света София“' }, { term: 'двореца „Топкапъ“' }],
        extras: [
          {
            label: 'Следобед (по желание)',
            title: 'Традиционен турски хамам и масаж',
            description:
              'Време само за теб. Първо се отпускаш на топлия мраморен камък, после идват ексфолиране и отпускащ масаж. Имаш избор между два пакета:',
            options: [
              '🌿 пакет 1 час традиционен турски хамам и масаж (75 EUR)',
              '🌿 пакет 1,5 часа традиционен турски хамам и масаж (95 EUR)',
            ],
          },
        ],
        accommodation: 'Нощувка в Истанбул',
        meals: ['закуска'],
      },
      {
        day: 4,
        title: 'Балат – църквата „Свети Стефан“ – фотосесия и празнична вечеря',
        description:
          'Балат е квартал, в който Истанбул забавя ход. Векове наред тук са живели евреи, гърци, арменци и българи, а синагоги, църкви и джамии и до днес стоят почти една до друга. Ще се разходим по стръмни калдъръмени улички с пъстри къщи и дървени еркери, покрай антикварни магазинчета и ретро кафенета. Всеки ъгъл тук е готова снимка. На брега на Златния рог се издига българската църква „Свети Стефан“, изцяло изработена от метал и осветена през 1898 г. Място, което всеки българин трябва да види. А вечерта ще отпразнуваме празника със специална вечеря и круиз из Босфора.',
        descriptionHighlights: [
          { term: 'Балат' },
          { term: '„Свети Стефан“' },
          { term: 'специална вечеря и круиз из Босфора' },
        ],
        extras: [
          {
            label: 'Следобед (по желание)',
            title: 'Фотосесия на покрив с гледка',
            price: 'между 60 и 120 EUR в зависимост от броя и концепцията',
            description:
              'Позираш в развята рокля на фона на минаретата и Босфора, за снимки, които ще пазиш цял живот.',
          },
        ],
        accommodation: 'Нощувка в Истанбул',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 5,
        title: 'Заминаване',
        description:
          'Свободно време за последно кафе с гледка, последни покупки или просто разходка без посока. Трансфер до летището за полет обратно до София.',
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    gallery: [
      photo('01_bosphorus_ferry', 'Корабче на Босфора пред Стария град по здрач', 1600, 1067),
      photo(
        '02_rooftop_photoshoot',
        'Фотосесия в развята рокля на покрив над Истанбул',
        1600,
        1067,
      ),
      photo('03_basilica_cistern', 'Мраморните колони на Цистерната Базилика', 1300, 900),
      photo('04_old_city_skyline', 'Джамиите на Стария град над Златния рог', 1300, 900),
      photo('05_grand_bazaar_lamps', 'Мозаечни лампи в магазин на Капалъ чарши', 800, 1100),
      photo('06_balat_houses', 'Пъстри къщи с еркери в Балат', 1300, 900),
      photo('07_whirling_dervishes', 'Церемонията на въртящите се дервиши', 1300, 900),
      photo('08_turkish_coffee', 'Турско кафе, налято от медно джезве', 1300, 900),
      photo('09_maidens_tower', 'Момината кула на Босфора по залез', 1300, 900),
      photo('10_balat_street', 'Улица с цветни къщи в Балат', 1300, 900),
      photo('11_galata_tower', 'Кулата Галата над покривите на Истанбул', 1600, 1067),
      photo('12_bosphorus_bridge_night', 'Мостът над Босфора през нощта', 1600, 1067),
      photo('13_grand_bazaar', 'Покритите улици на Капалъ чарши', 1300, 900),
      photo('14_dervish', 'Въртящ се дервиш', 1300, 900),
      photo('15_istiklal_tram', 'Червеният трамвай на „Истиклял“', 1300, 900),
      photo('16_mosque_courtyard', 'Джамия, видяна през арките на двора ѝ', 1300, 900),
    ],
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Истанбул по женски: 8 март под светлините на Босфора | Amelia Travel',
      description:
        '5-дневно пътуване до Истанбул само за жени за 8 март: Султанахмет, „Света София“, „Топкапъ“ и Балат с екскурзовод на български, круиз и празнична вечеря на Босфора.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/istanbul-tour/',
    },
    departureReturn: {
      departure: 'Летище Истанбул',
      return: 'Летище Истанбул',
    },
  };
}

// Amelia's five-day Marrakech, Agafay and Essaouira trip, listed under Кратки пътувания.
// The 12-day Morocco tour's questions that hold for this trip as they are, in that tour's order.
// Left out: the two age-band dates, the route's fitness and season, and withdrawing cash or buying
// a SIM in Casablanca or Fes. The first three are the women-only and solo questions; this trip's own
// age and flight questions follow them.
const AMELIA_MOROCCO_SHORT_FAQ_QUESTIONS: readonly string[] = [
  'Какво прави това пътуване „само за жени“ и кой ще води групата?',
  'Мога ли да доведа сина си, партньора си или мъж от семейството?',
  'Подходящо ли е за жени, които пътуват сами?',
  'Какво да очаквам от престоя в риад?',
  'Как да се обличам по време на пътуването?',
  'Нужна ли ми е виза за Мароко?',
  'Откъде да изтегля или обменя пари в брой за пътуването?',
  'Трябва ли ми адаптер за контактите?',
  'Може ли да се пие вода от чешмата?',
  'Как да се пазаря в суковете?',
  'Какво да знам за бакшишите?',
  'Безопасно ли е да се пътува в Мароко?',
  'Нужни ли са ваксини или здравни предпазни мерки?',
  'На какъв език се говори и трябва ли да знам арабски?',
  'Каква храна да очаквам и съобразявате ли се с хранителни режими?',
];

function createAmeliaMoroccoShortTour(): TourDetailContent {
  const moroccoFaq = createAmeliaMoroccoTour()?.faq;
  const sharedFaq = (moroccoFaq?.items ?? []).filter((item) =>
    AMELIA_MOROCCO_SHORT_FAQ_QUESTIONS.includes(item.question),
  );
  const highlightImage = (name: string, alt: string): TourImage => ({
    src: `/assets/images/amelia/tours/morocco-short/highlights/${name}.webp`,
    alt,
    width: 300,
    height: 300,
  });

  return {
    id: 'amelia-morocco-short-tour',
    slug: 'morocco-short-tour',
    title: 'Пет дни в ритъма на Мароко',
    fitnessLevel: 'Easy',
    destination: {
      country: 'Мароко',
      region: 'Маракеш, пустинята Агафай, Есауира',
      startLocation: 'Маракеш',
      endLocation: 'Маракеш',
    },
    category: 'Само за жени',
    duration: {
      days: 5,
      nights: 4,
    },
    price: {
      amount: 1030,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 10,
      max: 16,
    },
    departures: [{ date: '2027-02-09', ageGroupLabel: 'Всички възрасти' }],
    heroImage: {
      src: '/assets/images/amelia/tours/morocco-short/morocco-short-hero.webp',
      alt: 'Зала в риад с мозайки зелидж, резбован таван и марокански фенери',
      width: 1600,
      height: 1067,
    },
    introduction: [
      'Пет дни, три съвсем различни лица на Мароко.',
      'Започваме в Маракеш – с мозайките на Бен Юсеф, скритите градини на медината и традиционен хамам по желание. После се отправяме към каменистата пустиня Агафай, където ще готвим заедно, ще посрещнем залеза сред хълмовете и ще завършим деня под звездното небе. Завършваме на брега на Атлантика, в Есауира – с бяла медина, сини лодки и океански вятър.',
      'Пътуването е кратко, но не и претъпкано. Нужни са ти само няколко дни отпуск, а се връщаш с усещането, че си била далеч по-дълго. Подходящо е, ако за първи път обмисляш пътуване в група от жени, ако искаш да опознаеш Мароко, преди да се впуснеш в по-голямо приключение, или просто имаш нужда от глътка въздух, без да пренареждаш целия си живот.',
      'Пътуваме в малка група, с местна екскурзоводка и представителка на Amelia Travel.',
    ],
    highlights: [
      {
        lead: "Обяд в Amal Women's Training Center – социална кухня, която обучава и подкрепя местни жени.",
        title: {
          text: '',
          linkText: '',
          link: '',
        },
        image: highlightImage(
          'amal-lunch',
          'Марокански обяд с таджин, супа и сладкиши на кръгла маса',
        ),
      },
      {
        lead: 'Медресето Бен Юсеф.',
        title: {
          text: 'Мозайки зелидж, резбован кедър и тишина насред шума на медината.',
          linkText: '',
          link: '',
        },
        image: highlightImage(
          'ben-youssef',
          'Дворът на медресето Бен Юсеф с мозайки зелидж и басейн',
        ),
      },
      {
        lead: 'Традиционен хамам (по желание).',
        title: {
          text: 'Мароканският ритуал, след който ще се чувстваш като нова.',
          linkText: '',
          link: '',
        },
        image: highlightImage('hammam', 'Мраморна зала на традиционен хамам'),
      },
      {
        lead: 'Готварски уоркшоп в пустинята Агафай.',
        title: {
          text: '',
          linkText: '',
          link: '',
        },
        image: highlightImage(
          'agafay-cooking',
          'Тераса на пустинния лагер в Агафай с гледка към хълмовете и Високия Атлас',
        ),
      },
      {
        lead: 'Есауира.',
        title: {
          text: 'Океански вятър, сини врати, сини лодки и свободен следобед, който сама решаваш как да прекараш.',
          linkText: '',
          link: '',
        },
        image: highlightImage('essaouira', 'Сини рибарски лодки пред крепостта Скала в Есауира'),
      },
    ],
    included: [
      'Англоговоряща жена екскурзовод през цялата 5-дневна програма',
      'Частен транспорт по време на целия маршрут, включително летищни трансфери от/до летище Маракеш Менара',
      'Обиколка на Маракеш с екскурзовод (включително входни такси за медресето Бен Юсеф и Le Jardin Secret)',
      "Обяд в Amal Women's Training Center на ден 1",
      'Разходка с екскурзовод в пустинята Агафай',
      'Пешеходна обиколка на Есауира с екскурзовод',
      'Кулинарен клас и вечеря в Агафай',
      'Представител на Amelia Travel',
      'Туристическа медицинска застраховка',
    ],
    notIncluded: [
      'Международни полети',
      'Трансфер от/до летище София',
      'Хранения, които не са споменати в програмата',
      'Напитки, лични разходи и бакшиши',
      'Доплащане за единична стая - 350 EUR',
      'Хамам в Маракеш (по желание) - 70-85 EUR на човек според включените процедури',
    ],
    itinerary: [
      {
        day: 1,
        title: 'От София до Маракеш – първи открития',
        description:
          "Отпътуваме от летище София с полет до Маракеш. При пристигането ни на летище Маракеш Менара нашата местна представителка ще ни посрещне и ще ни съдейства с трансфера до риада, разположена в сърцето на медината. Пътуването е около 20–30 минути.\n\nЗа първия ни обяд сме избрали специално място – Amal Women's Training Center, в квартал Гелиз. Това е социално предприятие, което подкрепя жени в неравностойно положение, като им предоставя обучение и възможност за професионална реализация в кулинарията. Ще обядваме в приятен вътрешен двор с градина и ще направим първите си стъпки в света на мароканската кухня и гостоприемство.\n\nСледобедът е свободен – време да си починем след пътуването или да излезем на първа разходка из града. Можем да се отправим към Казбата или да разгледаме Мелах – историческия еврейски квартал на Маракеш.\n\nВечерта е свободна, за да се насладим на първите си впечатления от града.",
        descriptionHighlights: [{ term: "Amal Women's Training Center" }],
        accommodation: 'Нощувка в Маракеш',
        meals: ['обяд'],
      },
      {
        day: 2,
        title: 'Маракеш – история, градини и традиционен хамам по желание',
        description:
          'Днес продължаваме с опознаването на Маракеш. Започваме от медресето Бен Юсеф – някогашно ислямско училище и един от най-впечатляващите исторически паметници на града. Ще разгледаме красивите мозайки в традиционната техника зелидж, фината резба върху кедрово дърво и тихите вътрешни дворове, които разкриват майсторството на мароканските занаятчии.\n\nСлед това се отправяме към Le Jardin Secret („Тайната градина“) – реставрирана историческа градина, скрита сред тесните улички на медината. Това е едно от онези места, където можем за малко да избягаме от оживлението на суковете и да се насладим на спокойствието.\n\nЗа обяд ще имаме свободно време и възможност да изберем местен ресторант според настроението си.\n\nСледобед има възможност за специално преживяване по желание – посещение на традиционен марокански хамам. Това е един от най-характерните ритуали за грижа за тялото в Мароко и чудесна възможност да се докоснем до местните традиции.',
        descriptionHighlights: [{ term: 'медресето Бен Юсеф' }, { term: 'Le Jardin Secret' }],
        extras: [
          {
            label: 'Следобед (по желание)',
            title: 'Традиционен марокански хамам – 1 ч. 45 мин.',
            price: '70-85 EUR на човек според включените процедури',
            description:
              'Ще се насладим на ритуал за дълбоко почистване и ексфолиране на кожата с традиционна ръкавица кеса и черен евкалиптов сапун. Следва маска с избрана глина – зелена, червена, розова или бяла. Преживяването завършва с един час релаксиращ или дрениращ масаж – време да забавим темпото и да се погрижим за себе си.',
          },
        ],
        afterExtras: ['Останалата част от следобеда и вечерта са свободни.'],
        accommodation: 'Нощувка в Маракеш',
        meals: ['закуска'],
      },
      {
        day: 3,
        title: 'Пустинята Агафай – вкусовете на Мароко и нощ под звездите',
        description:
          'След закуска напускаме Маракеш и се отправяме към пустинята Агафай, на около 45–60 минути път югозападно от града.\n\nПостепенно оставяме градския шум зад гърба си, а пейзажът се променя – пред нас се разкриват скалисти пустинни хълмове с красиви гледки към планината Висок Атлас.\n\nПристигаме в нашия пустинен лагер и се настаняваме, когато стаите са готови. Ще имаме време да си починем и да се насладим на спокойствието и необятните гледки към пустинния пейзаж.\n\nСлед това ще се отправим на разходка с местен екскурзовод из хълмовете на Агафай, за да опознаем отблизо необичайния пустинен пейзаж и красивите гледки към планината Висок Атлас.\n\nВечерта ни очаква едно по-различно преживяване – кулинарен клас, в който ще се запознаем с традиционната мароканска кухня и сами ще приготвим вечерята си. Ще научим повече за местните продукти, подправките и характерните вкусове на Мароко, а след това ще седнем заедно около трапезата, за да опитаме това, което сме сътворили.\n\nЩе завършим деня под звездното небе на пустинята – далеч от светлините и шума на града.',
        descriptionHighlights: [{ term: 'пустинята Агафай' }],
        accommodation: 'Нощувка в пустинята Агафай',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 4,
        title: 'Есауира – атлантическото крайбрежие и сините врати на медината',
        description:
          'След закуска се отправяме към Есауира – очарователен крайбрежен град на брега на Атлантическия океан. Пътуването ни продължава около 3–3,5 часа.\n\nОколо обяд ще започнем пешеходната си разходка с местен екскурзовод из града. Ще разгледаме крепостните стени Скала дьо ла Вил от XVIII век, които се издигат над океана и пазят редица бронзови оръдия. Ще се потопим в атмосферата на медината, включена в списъка на ЮНЕСКО – с белите фасади, сините врати, малките занаятчийски работилници и художествените галерии.\n\nЩе стигнем и до рибарското пристанище, където сините лодки и местните рибари създават една от най-разпознаваемите гледки на Есауира.\n\nЗа обяд ще имаме свободно време. Препоръчваме да се възползваме от възможността да опитаме пресни морски дарове в някой от местните ресторанти.\n\nСледобедът е свободен за още малко открития. Можем да се изгубим из малките улички на медината, да разгледаме магазинчетата на местните занаятчии, да се разходим по плажа или просто да се насладим на чаша кафе с гледка към океана.\n\nВ късния следобед потегляме обратно към Маракеш. Очакваме да пристигнем около 19:30–20:00 ч.',
        descriptionHighlights: [
          { term: 'пешеходната си разходка с местен екскурзовод' },
          { term: 'Скала дьо ла Вил' },
        ],
        accommodation: 'Нощувка в Маракеш',
        meals: ['закуска'],
      },
      {
        day: 5,
        title: 'Обратно към София',
        description:
          'Последната ни сутрин в Мароко започва рано. Освобождаваме стаите и с частен трансфер се отправяме към летище Маракеш Менара, откъдето ще отпътуваме с обратния полет към София.\n\nПрибираме се с нови впечатления, споделени моменти и още една история от пътешествията ни.',
        accommodation: null,
        meals: [],
      },
    ],
    // The gallery grid repeats a six-photo pattern: the 1st and 3rd get a tall slot and the 5th a
    // wide one, so portrait photos sit at 1, 3, 7 and 9 and wide ones (rugs, Essaouira) at 5 and 11. Twelve
    // photos fill the pattern twice over, leaving no empty slot in the last row.
    // The souk and rugs are copies of the 12-day tour's only Marrakech photos: under its paths they
    // would be served as that tour's small AVIF copies and look soft in this grid's larger slots.
    gallery: [
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/01_moroccan-lunch.webp',
        alt: 'Марокански обяд с таджин, супа и сладкиши на кръгла маса',
        width: 734,
        height: 1100,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/06_marrakech-souk.webp',
        alt: 'Сук в медината на Маракеш',
        width: 1100,
        height: 550,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/08_jardin-secret.webp',
        alt: 'Кафене под чадъри в Le Jardin Secret, Маракеш',
        width: 825,
        height: 1100,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/02_ben-youssef.webp',
        alt: 'Дворът на медресето Бен Юсеф с мозайки зелидж и басейн',
        width: 1100,
        height: 730,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/07_marrakech-rugs.webp',
        alt: 'Килими под минаре в Маракеш',
        width: 1100,
        height: 550,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/03_hammam.webp',
        alt: 'Мраморна зала на традиционен хамам',
        width: 1100,
        height: 1100,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/09_woodcarver.webp',
        alt: 'Майстор резбар в работилницата си в медината',
        width: 825,
        height: 1100,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/10_souk-masks.webp',
        alt: 'Дървени маски на сергия в сука на Маракеш',
        width: 825,
        height: 1100,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/04_agafay-camp.webp',
        alt: 'Тераса на пустинния лагер в Агафай с гледка към хълмовете и Високия Атлас',
        width: 825,
        height: 1100,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/11_agafay-sunset.webp',
        alt: 'Залез над пустинния лагер в Агафай',
        width: 825,
        height: 1100,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/05_essaouira.webp',
        alt: 'Сини рибарски лодки пред крепостта Скала в Есауира',
        width: 1100,
        height: 733,
      },
      {
        src: '/assets/images/amelia/tours/morocco-short/gallery/12_agafay-hills.webp',
        alt: 'Хълмовете на пустинята Агафай с Високия Атлас на хоризонта',
        width: 825,
        height: 1100,
      },
    ],
    faq: moroccoFaq && {
      ...moroccoFaq,
      items: [
        // Only this trip falls in Ramadan: the 12-day tour runs in spring, after it.
        {
          question: 'Какво означава да пътуваме до Мароко по време на Рамадан?',
          answer: [
            'Мароко е мюсюлманска страна и по време на свещения месец Рамадан голяма част от местното население спазва пост – от изгрев до залез слънце.',
            'През 2027 г. Рамаданът се очаква да започне около 8 февруари и да продължи до 8–9 март. Това означава, че нашето пътуване между 9 и 13 февруари ще съвпадне с този специален период.',
            'През тези седмици ежедневието в страната има малко по-различен ритъм. Някои ресторанти, кафенета и магазини работят с променено работно време, а отделни посещения може да изискват известна гъвкавост в програмата.',
            'Това обаче не е пречка да опознаем Мароко пълноценно. Повечето от планираните преживявания остават част от пътуването, а ние ще се съобразим с местния ритъм и ще адаптираме програмата, ако е необходимо.',
            'Всъщност Рамадан е и възможност да видим една малко по-различна страна на Мароко. Особено интересни са вечерите, когато след залез слънце градовете оживяват, семействата се събират около трапезата, а улиците постепенно се изпълват с нова енергия.',
            'Това е още един начин да се докоснем до местната култура – не просто като посетители, а като пътешественици, които имат възможност да усетят живота в страната отвътре.',
          ],
        },
        ...sharedFaq.slice(0, 3),
        {
          question: 'На каква възраст са жените в групата?',
          answer: [
            'Това пътуване е за всички възрасти. Датата не е разделена на групи 20-45 г. и 40-65 г., както при по-дългите ни пътувания, така че в групата ще има жени на различна възраст.',
          ],
        },
        {
          question: 'Как се организират полетите?',
          answer: [
            'Международните полети не са включени в цената и всяка участничка купува билета си сама. След като потвърдиш участието си, ще ти изпратим препоръчителния полет и часовете, за да пътуваме заедно от летище София. Ако имаш нужда, ще ти помогнем и с избора и резервацията. Съветваме те да не купуваш билет, преди групата да е потвърдена.',
          ],
        },
        ...sharedFaq.slice(3),
      ],
    },
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Пет дни в ритъма на Мароко | Amelia Travel',
      description:
        '5-дневно пътуване до Мароко само за жени: Маракеш, хамам по желание, нощ в пустинния лагер в Агафай и Есауира на атлантическото крайбрежие.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/morocco-short-tour/',
    },
    departureReturn: {
      departure: 'Летище София',
      return: 'Летище София',
    },
  };
}

// Amelia's five-day Easter trip to western Cyprus, listed under Кратки пътувания. The group stays
// near Paphos all four nights. The itinerary, inclusions and exclusions are Amelia's own words;
// the introduction and highlights were drafted for this page.
const AMELIA_CYPRUS_ASSET_BASE = '/assets/images/amelia/tours/cyprus';

function createAmeliaCyprusTour(): TourDetailContent {
  const highlightImage = (name: string, alt: string): TourImage => ({
    src: `${AMELIA_CYPRUS_ASSET_BASE}/highlights/${name}.webp`,
    alt,
    width: 300,
    height: 300,
  });
  const photo = (file: string, alt: string, width: number, height: number): TourImage => ({
    src: `${AMELIA_CYPRUS_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width,
    height,
  });

  return {
    id: 'amelia-cyprus-tour',
    slug: 'cyprus-tour',
    title: 'Кипър за Великден: природа, вино и кипърска кухня',
    fitnessLevel: 'Easy',
    destination: {
      country: 'Кипър',
      region: 'Пафос, Синята лагуна, Катикас, Неа Пафос',
      startLocation: 'Ларнака',
      endLocation: 'Ларнака',
    },
    category: 'Само за жени',
    duration: {
      days: 5,
      nights: 4,
    },
    price: {
      amount: 1195,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 8,
      max: 9,
    },
    departures: ['2027-05-02'],
    heroImage: {
      src: `${AMELIA_CYPRUS_ASSET_BASE}/cyprus-hero.webp`,
      alt: 'Синята лагуна на полуостров Акамас от въздуха',
      width: 1600,
      height: 1067,
    },
    introduction: [
      'Великден посрещаме в Кипър – на острова, където в началото на май пролетта е в разгара си, морето вече е тюркоазено, а трапезата е дълга и щедра.',
      'Пет дни в западната част на острова, около Пафос. Кратка разходка до водопада Криту Тера, лодка до Синята лагуна, рибарското пристанище Агиос Георгиос сред скалите, местни вина и традиционното село Катикас с каменните му къщи. Един ден е посветен изцяло на кипърската кухня: готвим заедно и сядаме около обща трапеза. А последният ден ни връща назад във времето, сред античните руини на Неа Пафос.',
      'Пътуваме в малка група, с местна представителка, която е с нас през цялото пътуване.',
    ],
    highlights: [
      {
        lead: 'Разходка с лодка до Синята лагуна',
        title: {
          text: '– време за плуване в кристалните води или просто за почивка на борда.',
          linkText: '',
          link: '',
        },
        image: highlightImage('blue-lagoon', 'Лодка в тюркоазените води на Синята лагуна'),
      },
      {
        lead: 'Урок по традиционна кипърска кухня',
        title: {
          text: '– приготвяме ястията заедно, а след това сядаме около общата трапеза, за да опитаме всичко, което сме сготвили.',
          linkText: '',
          link: '',
        },
        image: highlightImage('cooking-class', 'Традиционни кипърски ястия на обща трапеза'),
      },
      {
        lead: 'Дегустация на местни вина и посещение на кипърско село',
        title: {
          text: '– запознаваме се с местните винени традиции и откриваме по-спокойния ритъм на живота на острова.',
          linkText: '',
          link: '',
        },
        image: highlightImage('wine-village', 'Чаши с местно вино в кипърско село'),
      },
      {
        lead: 'Археологическият обект Неа Пафос',
        title: {
          text: '– докосваме се до античното наследство на Кипър с помощта на местен екскурзовод.',
          linkText: '',
          link: '',
        },
        image: highlightImage('nea-paphos', 'Антична мозайка в археологическия парк Неа Пафос'),
      },
    ],
    included: [
      '4 нощувки със закуска в района на Пафос',
      'Трансфери от и до летище Ларнака',
      'Транспорт с частен бус по време на цялата програма, включително за багажа',
      'Местна представителка, която ще бъде с групата през цялото пътуване',
      'Разходка до водопад с местен гид',
      'Разходка с лодка до Синята лагуна',
      'Посещение на живописно рибарско пристанище',
      'Дегустация на местни вина',
      'Посещение и разходка из традиционно кипърско село',
      'Урок по традиционна кипърска кухня и храната, която ще приготвим',
      'Посещение на археологическия обект Неа Пафос с местен екскурзовод и включена входна такса',
      'Пакетирана вечеря при късното пристигане на 2 май',
      'Спирка при Скалата на Афродита в деня на отпътуване, ако часовете на полета позволяват',
      'Туристическа медицинска застраховка',
    ],
    notIncluded: [
      'Самолетни билети (можем да ти съдействаме с резервацията)',
      'Обеди (всяка участничка избира и заплаща сама храната си в местните ресторанти и таверни)',
      'Вечери, освен пакетираната вечеря при пристигането',
      'Лични разходи и допълнителни дейности по желание',
      'Доплащане за единична стая - 200 EUR',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Добре дошла в Кипър',
        description:
          'Късно вечерта пристигаме на летището в Ларнака, където ще ни посрещне местната ни представителка. С частен трансфер се отправяме към мястото за настаняване в района на Пафос. Тъй като пристигаме късно, за пътя сме предвидили пакетирана вечеря, включена в цената.',
        accommodation: 'Нощувка в района на Пафос',
        meals: ['вечеря'],
      },
      {
        day: 2,
        title: 'Водопади и крайбрежни гледки',
        description:
          'Започваме деня сред природата на Западен Кипър с разходка до водопада Криту Тера (Kritou Terra), заедно с местната ни представителка. Кръговият маршрут е около 3 км и преминава предимно по горска пътека. Последният участък е малко по-стръмен, след което трасето продължава по широк, обособен път.\n\nСлед това се отправяме към брега, откъдето с лодка ще стигнем до Синята лагуна. Там ще имаш време да поплуваш в кристалните води или просто да се отпуснеш на борда и да се насладиш на красивите гледки.\n\nОбядът не е включен в цената, а как ще организираме храненето през деня ще уточним на място – възможно е да предвидим и пакетиран обяд. Вечерта е свободна и можеш да я прекараш според собственото си настроение.',
        descriptionHighlights: [{ term: 'водопада Криту Тера' }, { term: 'Синята лагуна' }],
        accommodation: 'Нощувка в района на Пафос',
        meals: ['закуска'],
      },
      {
        day: 3,
        title: 'Рибарско пристанище, вино и традиционно село',
        description:
          'Денят започва с посещение на Агиос Георгиос (Agios Georgios) – живописно малко рибарско пристанище с красиви гледки към морето, разположено сред характерния скалист пейзаж на кипърското крайбрежие. Продължаваме с дегустация на местни вина, по време на която ще се запознаеш с традициите на винопроизводството на острова. Дегустацията е в малка местна винарна, която има и малък музей, а вината ѝ се продават само в района на Пафос. След свободно време за обяд се отправяме към Катикас (Kathikas) – красиво традиционно кипърско село с каменни къщи и много местен характер, където ще се разходим из малките му улички и ще усетим по-спокойния ритъм на местния живот. Вечерта е свободна.',
        descriptionHighlights: [
          { term: 'Агиос Георгиос' },
          { term: 'дегустация на местни вина' },
          { term: 'Катикас' },
        ],
        accommodation: 'Нощувка в района на Пафос',
        meals: ['закуска'],
      },
      {
        day: 4,
        title: 'Вкусът на Кипър',
        description:
          'Днес ще опознаем Кипър през неговата кухня. Ще се включим в урок по приготвяне на традиционни кипърски ястия и ще научим повече за местните продукти и кулинарните обичаи. Ще приготвим храната заедно, а след това ще седнем около общата трапеза, за да опитаме всичко, което сме сътворили. Храната е включена в цената. Следобедът е свободен – време да си починеш или да го прекараш както ти харесва.',
        descriptionHighlights: [{ term: 'урок по приготвяне на традиционни кипърски ястия' }],
        accommodation: 'Нощувка в района на Пафос',
        meals: ['закуска', 'обяд'],
      },
      {
        day: 5,
        title: 'Древен Кипър и сбогуване',
        description:
          'Последният ни ден на острова започва с посещение на археологическия обект Неа Пафос (Nea Paphos) с местен екскурзовод. Тук ще се докоснем до античното наследство на Кипър, а входната такса е включена в цената. След това ще имаме свободно време на пристанището в Пафос – за разходка край морето или кафе с гледка към лодките.\n\nСледобед се отправяме към летище Ларнака за обратния полет, който е планиран за късно вечерта. Ако часовете ни позволяват, ще направим и спирка при Скалата на Афродита (Петра ту Ромиу) – мястото, където според легендата богинята на любовта е излязла от морската пяна.',
        descriptionHighlights: [{ term: 'Неа Пафос' }, { term: 'Скалата на Афродита' }],
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    // Twelve photos: the grid's six-photo pattern, twice, fills every row. Portraits sit in the tall
    // slots (1, 3, 7, 9) and landscapes in the wide ones (5, 11). The two waterfall trail photos are
    // low resolution, so they stay in small slots (8, 10).
    gallery: [
      photo(
        '01_boat-turquoise-water',
        'Лодка в тюркоазените води край бреговете на Кипър',
        617,
        1100,
      ),
      photo('02_blue-lagoon', 'Синята лагуна на полуостров Акамас от въздуха', 1300, 975),
      photo('03_village-street', 'Калдъръмена уличка с цветя в кипърско село', 825, 1100),
      photo('04_meze', 'Кипърско мезе с маслини, кюфтета и печени зеленчуци', 1300, 867),
      photo('05_coastline', 'Тюркоазен залив по скалистото крайбрежие на Кипър', 1300, 975),
      photo(
        '06_paphos-columns',
        'Антични колони пред църквата „Агия Кириаки Хрисополитиса“ в Пафос',
        1300,
        867,
      ),
      photo('07_wine-tasting', 'Жена опитва бяло вино на открито', 733, 1100),
      photo(
        '11_waterfall-trail',
        'Каменна пътека сред зелени хълмове към водопада Криту Тера',
        678,
        737,
      ),
      photo('09_cooking', 'Зехтин се излива върху тава с ястие', 733, 1100),
      photo(
        '12_waterfall-walkway',
        'Дървена пътека с парапет покрай скалите по маршрута до водопада',
        635,
        705,
      ),
      photo('08_vineyard', 'Лозе със зрели гроздове на слънце', 1300, 867),
      photo('10_wine-picnic', 'Бяло вино, хляб и сирене на пикник', 880, 1100),
    ],
    faq: {
      heading: 'Често задавани въпроси за Кипър',
      intro: 'Практична информация преди да потеглиш за Кипър.',
      items: [
        {
          question: 'Кога започва пътуването спрямо Великден?',
          answer: [
            'Великден през 2027 г. е на 2 май. Пътуването ни започва именно тогава – пристигаме късно вечерта на летище Ларнака и се отправяме към Пафос.',
          ],
        },
        {
          question: 'Какво е времето в Кипър в началото на май?',
          answer: [
            'В началото на май в Кипър обикновено е топло и слънчево. Дневните температури са около 24–26°C, а вечерите са по-прохладни – около 15–17°C. Вземи лека връхна дреха за вечерните часове. Слънцето вече е силно, затова не забравяй слънцезащитния крем и шапката.',
          ],
        },
        {
          question: 'Може ли да се плува в морето през май?',
          answer: [
            'Да! В началото на май температурата на морската вода е около 19–20°C. По време на разходката с лодка до Синята лагуна ще имаш възможност да поплуваш или просто да се насладиш на времето на борда, ако водата ти се стори хладна.',
          ],
        },
        {
          question: 'Какъв документ ми трябва за Кипър?',
          answer: [
            'Кипър е член на Европейския съюз, затова можеш да пътуваш с валидна лична карта или паспорт. Не ти е необходима виза. Провери валидността на документа си преди пътуването.',
          ],
        },
        {
          question: 'Каква валута се използва в Кипър?',
          answer: [
            'Официалната валута е еврото. Банковите карти се приемат на повечето места, но е добре да имаш и малко пари в брой за дребни покупки и бакшиши.',
          ],
        },
        {
          question: 'Колко е физически натоварваща програмата?',
          answer: [
            'Пътуването не изисква специална физическа подготовка. Предвидили сме кратка разходка до водопад, разходки из пристанища и традиционно село, както и посещение на археологическия обект Неа Пафос. Препоръчваме удобни обувки за ходене.',
          ],
        },
        {
          question: 'Какво да си взема в куфара?',
          answer: [
            'Бански, кърпа, удобни обувки за разходки, лека връхна дреха за вечерите, слънчеви очила, шапка и слънцезащитен крем. Имай предвид, че контактите в Кипър са с три плоски щифта (тип G, както във Великобритания), затова ще ти е необходим адаптер.',
          ],
        },
        {
          question: 'Има ли директни полети от България до Ларнака?',
          answer: [
            'Да, Wizz Air обслужва директна линия между София и Ларнака. Самолетните билети не са включени в цената на пътуването, но можем да ти съдействаме с избора и резервацията им. Ще съобразим полетите с началото и края на програмата.',
          ],
        },
        {
          question: 'На какъв език се говори в Кипър?',
          answer: [
            'Официалните езици са гръцки и турски. В района на Пафос английският е широко разпространен и можеш спокойно да го използваш в ресторанти, магазини и хотели.',
          ],
        },
        {
          question: 'Колко голяма е групата?',
          answer: [
            'Пътуваме в група до 9 жени. Така запазваме по-непринудената атмосфера и възможността да споделяме преживяванията си, без да се губи усещането за малка група.',
          ],
        },
        {
          question: 'За каква възраст е пътуването?',
          answer: [
            'В групата се събират жени на различна възраст. Не поставяме горна възрастова граница – важното е да ти се пътува, да си любопитна към нови места и да ти допада идеята за споделени преживявания.',
          ],
        },
        {
          question: 'Мога ли да дойда сама?',
          answer: [
            'Разбира се! Групите на Amelia Travel са създадени и за жени, които искат да пътуват, но нямат компания или не искат да чакат някой да се присъедини към тях. Ако пътуваш с приятелка, можете да заявите обща стая. Ако предпочиташ самостоятелна стая, доплащането е 200 евро за целия престой.',
          ],
        },
        {
          question: 'Къде ще бъдем настанени?',
          answer: [
            'И четирите нощувки са в района на Пафос, на едно и също място. Няма да се налага да събираш багажа си всяка сутрин – ще се връщаме в хотела след разходките си през деня. Закуската е включена в цената.',
          ],
        },
        {
          question: 'Мога ли да заявя специални хранителни предпочитания или ограничения?',
          answer: [
            'При записването ни сподели, ако имаш алергии, непоносимости или специфичен хранителен режим. Ще предадем информацията на местните ни партньори, включително на организаторите на урока по кипърска кухня, за да могат да се съобразят с нея, доколкото е възможно.',
          ],
        },
        {
          question: 'Колко е пътят от летището до Пафос?',
          answer: [
            'Пътуването с бус от летище Ларнака до района на Пафос отнема около час и половина. Тъй като пристигаме късно вечерта, сме предвидили пакетирана вечеря за пътя.',
          ],
        },
        {
          question: 'Ще имам ли свободно време?',
          answer: [
            'Да! Обедите са свободни, за да можеш сама да избереш къде и какво да хапнеш. Следобедът на четвъртия ден също е свободен, а в последния ден ще имаме време за разходка и почивка на пристанището в Пафос.',
          ],
        },
        {
          question: 'Има ли часова разлика между България и Кипър?',
          answer: [
            'Не. България и Кипър са в една и съща часова зона, така че няма да се налага да сверяваш часовника си.',
          ],
        },
        {
          question: 'Ще мога ли да използвам телефона си както у дома?',
          answer: [
            'Да. Кипър е в Европейския съюз, затова можеш да използваш мобилния си план при условията на роуминг в ЕС. Възможно е да има ограничения за мобилните данни според тарифния ти план, затова провери условията при оператора си преди пътуването.',
          ],
        },
        {
          question: 'Нужна ли ми е медицинска застраховка?',
          answer: [
            'Медицинската застраховка за пътуването е включена в цената. Като гражданка на ЕС можеш да използваш и Европейската здравноосигурителна карта (ЕЗОК) за необходима медицинска помощ по време на престоя си в Кипър. Тя обаче не замества туристическата застраховка.',
          ],
        },
        {
          question: 'Възможно ли е програмата да се промени?',
          answer: [
            'Програмата е ориентировъчна. Някои от преживяванията зависят от метеорологичните условия. Ако се наложи промяна, ще те уведомим своевременно и ще се постараем да запазим максимално планираните преживявания.',
          ],
        },
      ],
    },
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Кипър за Великден: природа, вино и кипърска кухня | Amelia Travel',
      description:
        '5-дневно пътуване до Кипър само за жени за Великден: водопад, лодка до Синята лагуна, дегустация на вина, урок по кипърска кухня и Неа Пафос.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/cyprus-tour/',
    },
    departureReturn: {
      departure: 'Летище Ларнака',
      return: 'Летище Ларнака',
    },
  };
}

// Amelia's nine-day women's trip along southern Mozambique's coast, flying from Sofia. The title,
// SEO, introduction, highlights, itinerary, inclusions, exclusions and FAQ are Amelia's own words.
function createAmeliaMozambiqueTour(): TourDetailContent {
  const highlightImage = (name: string, alt: string): TourImage => ({
    src: `${AMELIA_MOZAMBIQUE_ASSET_BASE}/highlights/mozambique-${name}.webp`,
    alt,
    width: 300,
    height: 300,
  });
  const photo = (file: string, alt: string, width: number, height: number): TourImage => ({
    src: `${AMELIA_MOZAMBIQUE_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width,
    height,
  });

  return {
    id: 'amelia-mozambique-tour',
    slug: 'mozambique-tour',
    title: 'Мозамбик отблизо: от белите плажове на Базаруто до сърцето на Мапуто',
    fitnessLevel: 'Easy',
    destination: {
      country: 'Мозамбик',
      region: 'Мапуто, Шай-Шай, Виланкулос, Базаруто, Бара, Инямбане, Тофо',
      startLocation: 'Мапуто',
      endLocation: 'Мапуто',
    },
    category: 'Само за жени',
    duration: {
      days: 9,
      nights: 8,
    },
    price: {
      amount: 1990,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 10,
      max: 16,
    },
    departures: [
      { date: '2027-05-03', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-06-09', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-10-03', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-11-10', ageGroupLabel: 'Група 40-65 г.' },
    ],
    departuresNote:
      'Организираме всяко пътуване в две дати, за да пътувате с жени на сходна възраст и в сходен етап от живота.',
    heroImage: {
      src: `${AMELIA_MOZAMBIQUE_ASSET_BASE}/mozambique-hero.webp`,
      alt: 'Пясъчна ивица и лодки в тюркоазените води на Индийския океан отвисоко',
      width: 1600,
      height: 1066,
    },
    cardImage: {
      src: `${AMELIA_MOZAMBIQUE_ASSET_BASE}/mozambique-card.webp`,
      alt: 'Дау лодка с платно в спокойни води',
      width: 712,
      height: 890,
    },
    introduction: [
      'Представи си дни, в които сутрин се събуждаш край Индийския океан, следобед отплаваш с традиционна дау лодка към остров с бели плажове, а вечер опитваш местната кухня под звуците на африканската музика.',
      'Мозамбик е място, в което океанът задава ритъма, природата е навсякъде, а животът тече по свой собствен начин. В следващите 9 дни ще пътуваме по южното крайбрежие на страната – от оживеното Мапуто до плажовете на Виланкулос и водите на архипелага Базаруто, с време за почивка, срещи с местната култура и приключения край океана.',
      'Ще се качим на традиционна лодка, ще открием остров Магаруке, ще се разходим из крайбрежни градчета и ще стигнем до Тофо – едно от местата, известни с възможностите за срещи с китови акули и манти.',
      'Това е пътуване за онези моменти, в които оставяш ежедневието зад гърба си и просто се наслаждаваш на мястото, хората и преживяванията по пътя.',
    ],
    highlights: [
      {
        lead: 'Остров Магаруке:',
        title: {
          text: 'плаване с традиционна дау лодка до белите плажове на острова',
          linkText: '',
          link: '',
        },
        image: highlightImage('magaruque', 'Дау лодка с триъгълно платно в спокойни води'),
      },
      {
        lead: 'Базаруто:',
        title: {
          text: 'шнорхелинг сред кораловите рифове и пъстри рибки',
          linkText: '',
          link: '',
        },
        image: highlightImage('bazaruto', 'Коралов риф с гигантска мида'),
      },
      {
        lead: 'Тофо:',
        title: {
          text: 'рибарско селище с оживен плаж, малък местен пазар и тихия плаж Тофиньо',
          linkText: '',
          link: '',
        },
        image: highlightImage('tofo-beach', 'Човек със сърф на плажа по залез'),
      },
      {
        lead: 'Бара и Инямбане:',
        title: {
          text: 'палми, океан и усещане за безвремие',
          linkText: '',
          link: '',
        },
        image: highlightImage('barra', 'Палми и плаж с лодка в океана'),
      },
      {
        lead: 'Мапуто:',
        title: {
          text: 'столицата с португалска душа и африкански ритъм',
          linkText: '',
          link: '',
        },
        image: highlightImage('maputo', 'Крайбрежието на Мапуто по залез'),
      },
    ],
    included: [
      'Храна според програмата',
      'Настаняване според програмата',
      'Транспорт с 20-местен Toyota Coaster',
      'Шофьор и местен гид',
      'Представителка на Amelia Travel по време на цялото пътуване',
      'Гориво, пътни такси и необходимите транспортни разрешителни',
      'Целодневна екскурзия до остров Магаруке с традиционна дау лодка',
      'Вечеря в Neptune’s',
      'Пешеходна обиколка на Мапуто с местен гид',
      'Медицинска застраховка',
    ],
    notIncluded: [
      'Самолетни билети и летищни такси',
      'Визи',
      'Застраховка Отмяна на пътуване',
      'Бакшиши и лични разходи',
      'Храна и напитки, които не са посочени като включени в програмата',
      'Допълнителни дейности и услуги извън описаните в програмата',
      'Доплащане за единична стая - 300 EUR (до 4 единични стаи в група)',
    ],
    itinerary: [
      {
        day: 1,
        title: 'София – Мапуто',
        description:
          'Отпътуваме заедно от София с представителка на Amelia Travel, която ще бъде с нас през цялото пътуване. Предстои ни дълъг път до югоизточното крайбрежие на Африка, където ни очакват Индийският океан, малки крайбрежни градчета и острови с бял пясък. Пристигаме в Мапуто и се настаняваме, за да започнем приключението си отпочинали.',
        accommodation: 'Хотел в Мапуто',
        meals: [],
      },
      {
        day: 2,
        title: 'Шай-Шай',
        description:
          'Напускаме Мапуто и поемаме на север покрай крайбрежието на Мозамбик. Днешната ни спирка е Шай-Шай, столицата на провинция Газа, известна с дългите си плажове и топлите води на Индийския океан. След пристигането ни остава време да се разходим край морето и да усетим първия полъх на крайбрежния живот в Мозамбик. След пътя денят е подходящ за по-бавно темпо и почивка.',
        descriptionHighlights: [{ term: 'Шай-Шай' }],
        accommodation: 'Курортен комплекс в Шай-Шай',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 3,
        title: 'Виланкулос',
        description:
          'Продължаваме на север към Виланкулос – крайбрежно градче, където рибарски лодки и традиционни дау плават по синята линия на хоризонта. Палмите, широките пясъчни плажове и спокойният ритъм на местния живот придават на мястото особен чар.\n\nВиланкулос е и входът към архипелага Базаруто – една от най-красивите морски зони на Мозамбик, с коралови рифове, пясъчни дюни и прозрачни води. Вечерта е свободна, за да се насладим на градчето и океанския въздух.',
        descriptionHighlights: [{ term: 'Виланкулос' }, { term: 'архипелага Базаруто' }],
        accommodation: 'Сафари палатка със собствена баня във Виланкулос',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 4,
        title: 'Остров Магаруке',
        description:
          'Днес се отправяме към остров Магаруке с дау – традиционна лодка, която е част от морската култура на Мозамбик. Плаваме към архипелага Базаруто, където ни очакват бели плажове и кристално чисти води.\n\nЩе имаме време за шнорхелинг сред кораловите рифове, разходки по острова и почивка край океана. Сред природните забележителности на Магаруке е и неговият фар. След целодневната екскурзия се връщаме във Виланкулос.',
        descriptionHighlights: [{ term: 'остров Магаруке' }, { term: 'шнорхелинг' }],
        accommodation: 'Сафари палатка със собствена баня във Виланкулос',
        meals: ['закуска', 'обяд', 'вечеря'],
      },
      {
        day: 5,
        title: 'Плаж Бара и Инямбане',
        description:
          'Оставяме Виланкулос зад гърба си и продължаваме на юг към района на Инямбане. По пътя се сменят малки населени места, кокосови палми и тропическа растителност. Пристигаме на плаж Бара – дълга пясъчна ивица, обградена от палми, с топлите води на Индийския океан пред нас.\n\nНастаняваме се край плажа, а вечерта ни очаква вечеря в Neptune’s. След дните на път и морски приключения това е възможност да се отпуснем и да се насладим на крайбрежната атмосфера.',
        descriptionHighlights: [{ term: 'Инямбане' }, { term: 'плаж Бара' }],
        accommodation: 'Лодж на плаж Бара',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 6,
        title: 'Бара: ден без планове',
        description:
          'Днес няма фиксирана програма. Можем да започнем сутринта с разходка по плажа, да прекараме няколко часа край басейна или да се насладим на океана според условията. В района има възможности за водни спортове, гмуркане и разходки с лодка, ако ни се иска да добавим още нещо към деня.\n\nПонякога именно свободните дни оставят най-хубави спомени – когато можем да изберем сами как да прекараме времето си.',
        accommodation: 'Лодж на плаж Бара',
        meals: ['закуска'],
      },
      {
        day: 7,
        title: 'Тофо',
        description:
          'Днес посещаваме Тофо – малко рибарско селище, превърнало се в любимо място на пътешественици, сърфисти и любители на подводния свят. Главният плаж е оживен, с крайбрежни заведения и малък местен пазар, а наблизо се намира и по-тихият плаж Тофиньо.\n\nВодите около Тофо са известни с богатия си морски живот. При подходящи условия тук могат да се наблюдават манти, китови акули и делфини. На сушата ни очакват разходки край брега и възможност да опитаме местната кухня, преди да се върнем към Бара.',
        descriptionHighlights: [{ term: 'Тофо' }, { term: 'плаж Тофиньо' }],
        accommodation: 'Лодж на плаж Бара',
        meals: ['закуска'],
      },
      {
        day: 8,
        title: 'Мапуто',
        description:
          'Връщаме се в Мапуто, за да опознаем и градската страна на Мозамбик. С местен гид се отправяме на пешеходна обиколка из столицата – град с португалско архитектурно наследство, широки булеварди и оживени улици, по които се усеща срещата между различни култури.\n\nЩе разгледаме историческите части на града и характерната му архитектура, докато научаваме повече за миналото и ежедневието на Мапуто. След плажовете и островите тази разходка ни показва друга страна на страната, която опознаваме през последните дни.',
        descriptionHighlights: [{ term: 'пешеходна обиколка' }],
        accommodation: 'Хотел в Мапуто',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 9,
        title: 'Мапуто – София',
        description:
          'След закуска се отправяме към летището за полета обратно към София. С нас остават спомените за плаването с дау, белите плажове на Магаруке, крайбрежния живот на Тофо и оживените улици на Мапуто – едно пътуване, в което океанът и местната култура вървяха ръка за ръка.',
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    gallery: [
      photo('01_sandbank-aerial', 'Пясъчна ивица и лодки в тюркоазени води отвисоко', 1300, 866),
      photo('02_dhow-sail', 'Дау лодка с платно в спокойни води', 880, 1100),
      photo('03_palms-beach-dhow', 'Плаж между палми и дау лодка в океана', 1300, 867),
      photo('04_coral-reef', 'Коралов риф с гигантска мида', 1300, 975),
      photo('05_manta-ray', 'Скат сред пасаж рибки под водата', 733, 1100),
      photo('06_low-tide-beach', 'Широк плаж при отлив и платноходка на хоризонта', 1300, 867),
      photo('07_beach-village-life', 'Хора носят дърва по плажа край рибарско селище', 1300, 975),
      photo('08_surfer-beach', 'Човек със сърф на плажа по залез', 1300, 867),
      photo('09_maputo-waterfront', 'Крайбрежието на Мапуто по залез', 1300, 862),
      photo('10_palm-street-sunset', 'Улица с палми и тук-тук по залез', 1300, 867),
      photo('11_ocean-waves-aerial', 'Вълни на Индийския океан и пясъчен бряг отвисоко', 1300, 730),
    ],
    faq: {
      heading: 'Често задавани въпроси за Мозамбик',
      intro: 'Практична информация преди да потеглиш за Мозамбик.',
      items: [
        {
          question: 'Как се стига до Мозамбик?',
          answer: [
            'Отпътуваме заедно от София, а представителка на Amelia Travel ще бъде с групата през цялото пътуване. Самолетните билети не са включени в цената.',
          ],
        },
        {
          question: 'Нужна ли е виза за Мозамбик?',
          answer: [
            'Да, за български граждани е необходима виза. Можеш да кандидатстваш предварително онлайн или да получиш виза при пристигане на летището в Мапуто. Паспортът ти трябва да е валиден поне 6 месеца от датата на пристигане. Преди пътуването ще ти предоставим информация за необходимите документи и процедурата.',
          ],
        },
        {
          question: 'Какво време ни очаква в Мозамбик?',
          answer: [
            'Мозамбик има тропически климат, а по крайбрежието температурите обикновено са високи през цялата година. Сезоните са два – сух и дъждовен, затова времето зависи от периода на пътуването. Ще ти дадем конкретни насоки какво да подготвиш за багажа си според датите.',
          ],
        },
        {
          question: 'Ще имаме ли време за плаж и почивка?',
          answer: [
            'Разбира се! Освен посещенията на различни места, сме предвидили и време за по-бавно темпо. В Бара ни очаква цял ден без фиксирана програма, в който можеш да се насладиш на плажа, басейна или океана.',
          ],
        },
        {
          question: 'Ще можем ли да плуваме и да се гмуркаме с шнорхел?',
          answer: [
            'Да! Един от акцентите на пътуването е целодневната екскурзия до остров Магаруке с традиционна дау лодка. Там ще имаш възможност да плуваш, да се разходиш по белите плажове и да опиташ шнорхелинг сред кораловите рифове. Екипировката за шнорхелинг е включена в цената на екскурзията.',
          ],
        },
        {
          question: 'Има ли шанс да видим китови акули и манти?',
          answer: [
            'Тофо е едно от известните места в Мозамбик за срещи с китови акули и манти. При подходящи условия можеш да наблюдаваш тези впечатляващи морски обитатели в естествената им среда. Срещите с тях обаче зависят от сезона и природните условия и не могат да бъдат гарантирани. Излизането с лодка за наблюдение на китови акули и манти не е включено в цената – можеш да го заявиш на място в Тофо.',
          ],
        },
        {
          question: 'Как ще се придвижваме по време на пътуването?',
          answer: [
            'Ще пътуваме с 20-местен Toyota Coaster, с местен шофьор и гид. Маршрутът включва няколко по-дълги трансфера между крайбрежните градчета, затова е добре да си подготвена за повече време на път.',
          ],
        },
        {
          question: 'Какъв багаж да взема?',
          answer: [
            'Вземи мек сак или раница вместо куфар с твърди стени – местният ни партньор приема в микробуса само меки чанти. Ограничението е до 20 кг багаж на човек, а багаж над него не може да бъде натоварен.',
          ],
        },
        {
          question: 'Какво е настаняването?',
          answer: [
            'Ще нощуваме в хотели, сафари палатки със собствена баня, курортен комплекс и лоджове. Подбрали сме различни места, които ни позволяват да усетим атмосферата на всяка спирка по маршрута – от крайбрежните градчета до плажовете на Индийския океан.',
          ],
        },
        {
          question: 'Каква е физическата натовареност на пътуването?',
          answer: [
            'Пътуването съчетава по-дълги трансфери, разходки из градовете, плаване с лодка и време за плаж. Не е трекинг или спортно приключение, но е добре да се чувстваш комфортно при по-продължително придвижване и разнообразни активности.',
          ],
        },
        {
          question: 'Какво трябва да знам за медицинската застраховка?',
          answer: [
            'Медицинската застраховка е включена в цената на пътуването. Ще получиш информация за покритията и условията ѝ преди отпътуване.',
          ],
        },
        {
          question: 'Може ли да се пие чешмяната вода в Мозамбик?',
          answer: [
            'Не препоръчваме да пиеш чешмяна вода в Мозамбик. За пиене използвай бутилирана вода.',
          ],
        },
        {
          question: 'Каква валута се използва в Мозамбик?',
          answer: [
            'Официалната валута е мозамбикски метикал (MZN). В по-големите градове и туристическите места има банкомати и възможност за плащане с карта, но е добре да разполагаш и с пари в брой. Препоръчваме да имаш и малко евро или щатски долари за обмяна.',
          ],
        },
        {
          question: 'Ще имаме ли интернет и мобилна връзка?',
          answer: [
            'В хотелите и повечето места за настаняване има Wi-Fi, но качеството и скоростта могат да варират. Ако искаш да имаш интернет и извън тях, можеш да използваш местна SIM карта. Основните мобилни оператори са Vodacom, Movitel и mcel. Имай предвид, че покритието може да е ограничено в някои райони.',
          ],
        },
        {
          question: 'Какъв език се говори в Мозамбик?',
          answer: [
            'Официалният език е португалски. В туристическите райони и местата за настаняване можеш да срещнеш хора, които говорят английски. По време на пътуването с нас ще има местен гид, който ще помага с комуникацията.',
          ],
        },
        {
          question: 'Какви контакти и комуникация ще имаме по време на пътуването?',
          answer: [
            'С групата през цялото време ще бъде представителка на Amelia Travel, към която можеш да се обръщаш при въпроси или нужда от съдействие. Преди отпътуване ще получиш необходимите контакти и информация за връзка с местния екип.',
          ],
        },
        {
          question: 'Какви контакти са необходими за електрическите уреди?',
          answer: [
            'В Мозамбик се използва електричество с напрежение 220 V. Контактите са основно тип C, F и M. Препоръчваме да си вземеш универсален адаптер, за да можеш спокойно да зареждаш телефона, фотоапарата и останалите си устройства.',
          ],
        },
        {
          question: 'Има ли часова разлика с България?',
          answer: [
            'През зимата Мозамбик и България са в една часова зона. През лятото Мозамбик е с един час назад спрямо България.',
          ],
        },
        {
          question: 'Безопасно ли е да се пътува в Мозамбик?',
          answer: [
            'Ще пътуваме с организиран маршрут, местен екип и представителка на Amelia Travel. Както във всяка дестинация, е важно да спазваме препоръките за безопасност, да пазим личните си вещи и да избягваме самостоятелни разходки в непознати райони през нощта.',
          ],
        },
      ],
    },
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Пътуване до Мозамбик – Базаруто, Тофо и Мапуто | Amelia Travel',
      description:
        'Открий Мозамбик с Amelia Travel – 9 дни по бреговете на Индийския океан, острови с бели плажове, традиционна дау лодка и африкански ритъм.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/mozambique-tour/',
    },
    departureReturn: {
      departure: 'Летище София',
      return: 'Летище София',
    },
  };
}

// Amelia's ten-day women's trip along the Silk Road, from Tashkent to Khiva, Bukhara and Samarkand.
// The introduction, itinerary, inclusions and exclusions are Amelia's own words; the title, the
// highlights and the SEO were drafted for the page. The international flights are not included, so
// the trip starts and ends at Tashkent airport.
function createAmeliaUzbekistanTour(): TourDetailContent {
  const highlightImage = (name: string, alt: string): TourImage => ({
    src: `${AMELIA_UZBEKISTAN_ASSET_BASE}/highlights/uzbekistan-${name}.webp`,
    alt,
    width: 300,
    height: 300,
  });
  const photo = (file: string, alt: string): TourImage => ({
    src: `${AMELIA_UZBEKISTAN_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width: 1300,
    height: 900,
  });

  return {
    id: 'amelia-uzbekistan-tour',
    slug: 'uzbekistan-tour',
    title: 'Узбекистан – по Пътя на коприната',
    fitnessLevel: 'Moderate',
    destination: {
      country: 'Узбекистан',
      region: 'Ташкент, Хива, Бухара, Нурата, Айдаркул, Самарканд',
      startLocation: 'Ташкент',
      endLocation: 'Ташкент',
    },
    category: 'Само за жени',
    duration: {
      days: 10,
      nights: 9,
    },
    price: {
      amount: 1050,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 8,
      max: 16,
    },
    departures: [
      { date: '2027-05-01', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-10-08', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2028-05-06', ageGroupLabel: 'Група 40-65 г.' },
    ],
    placesLeft: { '2027-05-01': '8+', '2027-10-08': 10, '2028-05-06': 12 },
    heroImage: {
      src: `${AMELIA_UZBEKISTAN_ASSET_BASE}/uzbekistan-hero.webp`,
      alt: 'Минаретата и куполите на Хива по залез, зад крепостните стени на Ичан Кала',
      width: 1300,
      height: 900,
    },
    cardImage: {
      src: `${AMELIA_UZBEKISTAN_ASSET_BASE}/uzbekistan-card.webp`,
      alt: 'Тюркоазени куполи в некропола Шахи Зинда, Самарканд',
      width: 720,
      height: 900,
    },
    introduction: [
      'Узбекистан е сърцето на Централна Азия и на древния Път на коприната. Векове наред оттук са минавали кервани с коприна, подправки и идеи между Китай и Средиземноморието. Тук са оставили следа Александър Македонски, Чингис хан и Тимур, а учени като астронома Улугбек и Авицена са превърнали градовете в средища на знанието.',
      'Днес страната е спокойна, гостоприемна и все още далеч от масовия туризъм. Ще видите тюркоазени куполи и мозайки, глинени крепости сред пустинята и базари, в които се търгува както преди стотици години.',
    ],
    highlights: [
      {
        lead: 'Хива:',
        title: {
          text: 'залез от крепостните стени на Ичан Кала, когато глината се обагря в златно',
          linkText: '',
          link: '',
        },
        image: highlightImage('khiva', 'Минаретата и куполите на Хива по залез'),
      },
      {
        lead: 'Бухара:',
        title: {
          text: 'куполните базари, чайханите около Ляби Хауз и Калян минаре, което дори Чингис хан пощадил',
          linkText: '',
          link: '',
        },
        image: highlightImage('bukhara', 'Калян минаре над покривите на Бухара по здрач'),
      },
      {
        lead: 'Регистан:',
        title: {
          text: 'трите медресета на Самарканд, осветени вечер, и светлинното шоу по фасадите им',
          linkText: '',
          link: '',
        },
        image: highlightImage('registan', 'Площад Регистан в Самарканд, осветен през нощта'),
      },
      {
        lead: 'Шахи Зинда:',
        title: {
          text: 'улица от гробници, обсипани с всички оттенъци на синьото',
          linkText: '',
          link: '',
        },
        image: highlightImage('shah-i-zinda', 'Тюркоазени куполи в некропола Шахи Зинда'),
      },
      {
        lead: 'Базарите:',
        title: {
          text: 'бижута, платове, подправки и топъл хляб, с които се търгува както преди стотици години',
          linkText: '',
          link: '',
        },
        image: highlightImage('bazaar', 'Узбекски хляб на сергия на пазара'),
      },
    ],
    included: [
      'Наземен транспорт според програмата, включително влакови билети',
      'Самолетен билет до Ургенч на ден 2',
      'Нощувки в стандартни 3-звездни хотели в двойна стая',
      'Местен екскурзовод по време на обиколките на споменатите забележителности',
      'Представител от Amelia Travel при минимум 8 души',
      'Храна според описанието',
      'Стандартна медицинска застраховка',
    ],
    notIncluded: [
      'Самолетен билет от България до Узбекистан и обратно',
      'Входни такси за споменатите обекти - около 150 EUR за всички обекти',
      'Храна и напитки, неспоменати в програмата',
      'Доплащане за единична стая - 350 EUR',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Пристигане в Ташкент',
        description: 'Трансфер до хотела и свободно време.',
        accommodation: 'Хотел в Ташкент',
        meals: [],
      },
      {
        day: 2,
        title: 'Ташкент – Ургенч – Хива',
        description:
          'Пътешествието започва с ранен полет на запад, към оазиса Хорезъм. Хива ни посреща като град, застинал във времето – зад високите глинени стени на Ичан Кала улиците, медресетата и минаретата изглеждат почти така, както са ги виждали кервани, пристигали от пустинята преди векове. Тук някога е бил един от най-големите пазари за роби по Пътя на коприната, а днес цари тишина, нарушавана само от гласовете на занаятчиите и стъпките по прашните улички.\n\nС екскурзовод ще се разходим из стария град, ще влезем в Джума джамията с нейната гора от резбовани дървени колони и ще видим недовършеното минаре Калта Минор, обсипано с тюркоазени плочки. Денят завършва по най-хубавия начин – със залеза от крепостните стени, когато глината се обагря в златно.',
        descriptionHighlights: [
          { term: 'Ичан Кала' },
          { term: 'Джума джамията' },
          { term: 'Калта Минор' },
        ],
        accommodation: 'Хотел в Хива',
        meals: ['закуска'],
      },
      {
        day: 3,
        title: 'Аяз Кала – Топрак Кала',
        description:
          'Днес напускаме града и навлизаме в пустинята, където лежат руините на древен Хорезъм – царство, процъфтявало много преди исляма, по времето, когато тук се почитал огънят на Заратустра. Глинените крепости Аяз Кала и Топрак Кала се издигат над пясъците като призраци на изчезнала цивилизация, а вятърът и тишината правят мястото почти нереално.\n\nСледобед се връщаме в Хива и имаме свободно време да се изгубим из уличките и да потърсим ръчно тъкани килими, керамика и дърворезба.',
        descriptionHighlights: [{ term: 'Аяз Кала' }, { term: 'Топрак Кала' }],
        accommodation: 'Хотел в Хива',
        meals: ['закуска'],
      },
      {
        day: 4,
        title: 'Хива – Бухара',
        description:
          'Рано сутринта бързият влак ни отвежда през пустинята Къзълкум до Бухара – свещения град на Централна Азия, в който някога е имало повече медресета и джамии, отколкото дни в годината. Тук историята не е зад музейно стъкло: живее в куполните базари, където и днес се търгуват бижута, платове и подправки, и в чайханите около Ляби Хауз.\n\nЩе се разходим из стария град, ще застанем под Калян минаре, което дори Чингис хан пощадил, и ще видим крепостта Арк, дом на бухарските емири.',
        descriptionHighlights: [
          { term: 'Ляби Хауз' },
          { term: 'Калян минаре' },
          { term: 'крепостта Арк' },
        ],
        accommodation: 'Хотел в Бухара',
        meals: ['закуска'],
      },
      {
        day: 5,
        title: 'Бухара',
        description:
          'След спокойна сутрин продължаваме да опознаваме Бухара отвъд главните площади. Посещаваме лятната резиденция на последния емир, в която източният разкош се смесва с европейски вкус, и малката порта Чор Минор с четирите ѝ кули. Отиваме и до мемориала на Бахаудин Накшбанди - суфийски учител от XIV век, почитан като покровител на Бухара. Следобедът е свободен за чай, пазар или просто разходка по стария град.',
        descriptionHighlights: [
          { term: 'лятната резиденция на последния емир' },
          { term: 'Чор Минор' },
          { term: 'Бахаудин Накшбанди' },
        ],
        accommodation: 'Хотел в Бухара',
        meals: ['закуска'],
      },
      {
        day: 6,
        title: 'Бухара – Нурата – езерото Айдаркул',
        description:
          'Оставяме градовете зад себе си и тръгваме по стария керванен път към пустинята. Спираме при майстори керамици в Гиждуван, чиито шарки се предават от поколение на поколение, и при руините на кервансарая Рабат-и Малик, където някога са отсядали търговците. Следобед стигаме до езерото Айдаркул - синя вода сред пясъците, идеална за разходка или езда на камила.\n\nВечерта ни чака лагер от юрти и вечеря край огъня, където ще имаме възможност да чуем традиционни песни и да научим повече за културата на региона, а над нас – небе, обсипано със звезди.',
        descriptionHighlights: [
          { term: 'Гиждуван' },
          { term: 'Рабат-и Малик' },
          { term: 'езерото Айдаркул' },
        ],
        accommodation: 'Лагер от юрти',
        meals: ['закуска', 'обяд', 'вечеря'],
      },
      {
        day: 7,
        title: 'Самарканд',
        description:
          'Утрото в пустинята е тихо и свежо – време за чай пред юртата и последна разходка сред пясъците. След това потегляме към Самарканд, града на Тимур и една от най-старите столици в света. Вечерта излизаме на площад Регистан, когато трите медресета светят под прожекторите, и гледаме светлинното шоу, което превръща фасадите им в приказка.',
        descriptionHighlights: [{ term: 'площад Регистан' }],
        accommodation: 'Хотел в Самарканд',
        meals: ['закуска'],
      },
      {
        day: 8,
        title: 'Самарканд',
        description:
          'Самарканд е градът, който поетите наричат „перлата на Изтока“, и днес ще разберем защо. Ще видим Регистан на дневна светлина, мавзолея Гур-Емир, където почива Тимур, и некропола Шахи Зинда – улица от гробници, обсипани с всички оттенъци на синьото. Ще чуем легендите за джамията Биби Ханъм, построена в чест на любимата съпруга на Тимур.\n\nДенят завършва в село Конигил, където и днес правят хартия по стария самаркандски начин.',
        descriptionHighlights: [
          { term: 'Гур-Емир' },
          { term: 'Шахи Зинда' },
          { term: 'Биби Ханъм' },
          { term: 'Конигил' },
        ],
        accommodation: 'Хотел в Самарканд',
        meals: ['закуска'],
      },
      {
        day: 9,
        title: 'Самарканд – Ташкент',
        description:
          'Последният ден в Самарканд ни връща към корените му. На хълма Афрасиаб лежат останките на древния град, който е видял Александър Македонски и е бил разрушен от Чингис хан, а наблизо е обсерваторията на Улугбек – владетеля учен, който е картографирал звездите с невероятна точност.\n\nСледва разходка из руската част на града със спокойни алеи и сгради от времето на империята – съвсем различно лице на Самарканд. Вечерта бързият влак ни отвежда до Ташкент, където вдигаме чаша на прощалната вечеря.',
        descriptionHighlights: [{ term: 'Афрасиаб' }, { term: 'обсерваторията на Улугбек' }],
        accommodation: 'Хотел в Ташкент',
        meals: ['закуска'],
      },
      {
        day: 10,
        title: 'Отпътуване от Ташкент',
        description: 'Трансфер от хотела до летището за полет обратно до България.',
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    gallery: [
      photo('01_registan-night', 'Площад Регистан в Самарканд, осветен през нощта'),
      photo('02_khiva-sunset', 'Минаретата и куполите на Хива по залез'),
      photo('03_shah-i-zinda-domes', 'Тюркоазени куполи в некропола Шахи Зинда, Самарканд'),
      photo('04_bukhara-kalyan-minaret', 'Калян минаре и сините куполи на Бухара по здрач'),
      photo('05_khiva-night-walls', 'Осветените глинени стени на Ичан Кала в Хива през нощта'),
      photo('06_shah-i-zinda-street', 'Улицата между мавзолеите на Шахи Зинда'),
      photo('07_bazaar-bread', 'Узбекски хляб на сергия на пазара'),
      photo('08_ceramic-figurines', 'Керамични фигурки на старци в шарени халати'),
      photo('09_tiled-portal', 'Сводест портал, покрит с мозайки и сталактитна украса'),
      photo('10_tashkent-hazrati-imam', 'Комплексът Хазрати Имам в Ташкент'),
      photo('11_chorsu-bazaar', 'Куполът на базара Чорсу в Ташкент'),
      photo('12_tashkent-metro', 'Мраморна станция с полилеи в метрото на Ташкент'),
    ],
    faq: {
      heading: 'Често задавани въпроси за Узбекистан',
      intro: 'Практична информация преди да потеглите за Узбекистан.',
      items: [
        {
          question: 'Трябва ли ми виза за Узбекистан?',
          answer: [
            'Не. Българските граждани с обикновен паспорт влизат в Узбекистан без виза за престой до 30 дни, така че 10-дневният тур е изцяло в този срок. Паспортът ви трябва да е валиден поне 6 месеца след датата на връщане.',
          ],
        },
        {
          question: 'Трябва ли да се регистрирам при пристигане?',
          answer: [
            'Не е нужно да правите нищо. Регистрацията на чуждите граждани се извършва от хотелите, в които отсядате.',
          ],
        },
        {
          question: 'Включен ли е самолетният билет от България?',
          answer: [
            'Международният билет до Ташкент и обратно не е включен в цената. Можем да ви помогнем с избора и закупуването на подходящ полет, а ако предпочитате, можете да организирате билетите си и самостоятелно. Вътрешният полет от Ташкент до Ургенч на втория ден е включен.',
          ],
        },
        {
          question: 'Колко души е групата?',
          answer: [
            'Групата е от 8 до 16 души. При минимум 8 записани туристи с групата пътува и представител на Amelia Travel.',
          ],
        },
        {
          question: 'Пътувам сама. Задължително ли е да плащам единична стая?',
          answer: [
            'Ако желаете, ще се опитаме да ви настаним със съквартирантка от групата. Ако такава няма, се доплаща единична стая.',
          ],
        },
        {
          question: 'Как се плаща и какви са сроковете?',
          answer: [
            'Плащането и сроковете са според стандартните ни условия, публикувани на ameliatravel.bg.',
          ],
        },
        {
          question: 'В какви хотели ще отседнем?',
          answer: [
            'Нощувате в стандартни хотели 3* в двойни стаи, в Ташкент, Хива, Бухара и Самарканд. Шестата нощ е в лагер от юрти край езерото Айдаркул.',
          ],
        },
        {
          question: 'Какво е нощувката в юрта?',
          answer: [
            'Юртите са традиционни шатри от филц, подредени в лагер сред пустинята. В една юрта се спи по 4 души. Вечерите в пустинята са хладни, затова ви препоръчваме да вземете топла дреха.',
          ],
        },
        {
          question: 'Какви хранения са включени?',
          answer: [
            'Всеки ден е включена закуска. В лагера с юрти са включени закуска, обяд и вечеря край огъня. Останалите хранения не са включени, така че ще имате свобода да опитате местни ресторанти и чайхани.',
          ],
        },
        {
          question: 'Има ли вегетарианска храна?',
          answer: [
            'Да. В местната кухня има много ястия със зеленчуци, бобови и тестени изделия. Ако имате специални изисквания за храната, кажете ни при записването.',
          ],
        },
        {
          question: 'Колко е натоварена програмата?',
          answer: [
            'Програмата е със средна натовареност. Разглеждаме старите градове с екскурзовод, а между тях пътуваме с вътрешен полет, бърз влак и кола. В Хива, Бухара и Ташкент има и свободно време за почивка и разходки.',
          ],
        },
        {
          question: 'Има ли изисквания за здравословното състояние на участниците?',
          answer: [
            'Турът е подходящ за хора в добро общо здраве, които могат да вървят по няколко часа на ден. Ако имате затруднения с мобилността или други здравословни проблеми, които могат да повлияят на пътуването, трябва да ни уведомите предварително, при записването.',
          ],
        },
        {
          question: 'На какъв език говорят екскурзоводите?',
          answer: ['Местните екскурзоводи водят обиколките на английски език.'],
        },
        {
          question: 'Безопасно ли е да се пътува в Узбекистан?',
          answer: [
            'Да. Узбекистан е спокойна и гостоприемна страна, а през цялото време сте с организирана група и местен екскурзовод.',
          ],
        },
        {
          question: 'Как да се облека?',
          answer: [
            'Вземете удобни обувки за ходене и леки дрехи за деня. За вечерите в пустинята ще ви трябва нещо топло. При посещение на джамии и мавзолеи раменете и коленете трябва да са покрити, а жените е добре да имат шал.',
          ],
        },
        {
          question: 'Каква валута се използва и приемат ли се карти?',
          answer: [
            'Местната валута е узбекският сум. В големите хотели и магазини се приемат карти, но на базарите и в по-малките заведения се плаща в брой. Препоръчваме да носите пари в брой в щатски долари, които да обмените на място.',
          ],
        },
        {
          question: 'Ще имам ли интернет?',
          answer: [
            'В хотелите има Wi-Fi. За връзка през деня можете да си купите местна SIM карта на летището в Ташкент. Проверете и роуминг тарифите на своя оператор.',
          ],
        },
        {
          question: 'Нужна ли е застраховка?',
          answer: [
            'В цената е включена стандартна медицинска застраховка. Допълнителна застраховка срещу отмяна на пътуването не е включена.',
          ],
        },
        {
          question: 'Как мога да се запиша?',
          answer: [
            'Пишете ни в съобщение или се свържете с нас през ameliatravel.bg. Ще ви изпратим подробности за датите, цената и плащането.',
          ],
        },
      ],
    },
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Пътуване до Узбекистан за жени – Хива, Бухара и Самарканд | Amelia Travel',
      description:
        'Узбекистан в малка група само за жени: 10 дни по Пътя на коприната – Хива, Бухара, Самарканд. Цена от 1050 EUR. Дати: 1 май и 8 октомври 2027, 6 май 2028.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/uzbekistan-tour/',
    },
    departureReturn: {
      departure: 'Летище Ташкент',
      return: 'Летище Ташкент',
    },
  };
}

// Amelia's nine-day women's trip to Japan, from Tokyo to Osaka. The introduction, highlights,
// itinerary, inclusions and exclusions are Amelia's own words; the title and the SEO were drafted
// for the page. The group size and the fitness level are still to be confirmed and stay off the page
// until then.
function createAmeliaJapanTour(): TourDetailContent {
  const highlightImage = (name: string, alt: string): TourImage => ({
    src: `${AMELIA_JAPAN_ASSET_BASE}/highlights/japan-${name}.webp`,
    alt,
    width: 300,
    height: 300,
  });
  const photo = (file: string, alt: string): TourImage => ({
    src: `${AMELIA_JAPAN_ASSET_BASE}/gallery/${file}.webp`,
    alt,
    width: 1300,
    height: 900,
  });

  return {
    id: 'amelia-japan-tour',
    slug: 'japan-tour',
    title: 'Япония – между неона и тишината',
    destination: {
      country: 'Япония',
      region: 'Токио, Кавагучико, Хаконе, Киото, Нара, Осака',
      startLocation: 'Токио',
      endLocation: 'Осака',
    },
    category: 'Само за жени',
    duration: {
      days: 9,
      nights: 8,
    },
    price: {
      amount: 1780,
      currency: 'EUR',
      unit: 'човек',
    },
    departures: [
      { date: '2027-10-09', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-10-23', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2028-03-12', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2028-03-26', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2028-10-08', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2028-10-22', ageGroupLabel: 'Група 20-45 г.' },
    ],
    heroImage: {
      src: `${AMELIA_JAPAN_ASSET_BASE}/japan-hero.webp`,
      alt: 'Планината Фуджи над езеро по залез',
      width: 1300,
      height: 900,
    },
    cardImage: {
      src: `${AMELIA_JAPAN_ASSET_BASE}/japan-card.webp`,
      alt: 'Червена пагода сред цъфнали вишни',
      width: 720,
      height: 900,
    },
    introduction: [
      'Има една Япония, която шепне: чайна с хартиени врати, храм сред дървета, пара над планински извор. И друга, която не млъква: светещи реклами, препълнени кръстовища, влакове, които тръгват точно навреме. Човек очаква двете да си пречат, а те живеят врата до врата. Зад ъгъла на най-оживената улица ви чака малко светилище, а пред него някой е спрял за минута, преди да продължи към работа.',
      'Япония знае кога да бърза и кога да спре. Влакът стрела прекосява страната с близо 300 км/ч, а в чаената церемония и най-малкото движение си има своето време. Тук старите занаяти се предават от поколение на поколение, сезоните се посрещат като празник, а вниманието към детайла личи във всичко – от градината на храма до подредбата на чинията. Затова в това пътуване ще опитаме и двете: ритъма на големия град и тишината извън него.',
    ],
    highlights: [
      {
        lead: 'Токио:',
        title: {
          text: 'светилището Мейджи Джингу, младежкият квартал Хараджуку и вечерните светлини на Шинджуку',
          linkText: '',
          link: '',
        },
        image: highlightImage('tokyo', 'Неонови реклами на оживена улица в Токио през нощта'),
      },
      {
        lead: 'Асакуса:',
        title: {
          text: 'храмът Сенсо-джи, търговската уличка Накамисе и духът на стария Едо',
          linkText: '',
          link: '',
        },
        image: highlightImage('asakusa', 'Портата Ходзомон на храма Сенсо-джи в Асакуса, Токио'),
      },
      {
        lead: 'Фуджи и Хаконе:',
        title: {
          text: 'гледки от езерото Кавагучико, въжена линия над вулканична долина и разходка по езерото Аши',
          linkText: '',
          link: '',
        },
        image: highlightImage('fuji', 'Планината Фуджи над езеро по залез'),
      },
      {
        lead: 'Киото и Нара:',
        title: {
          text: 'портите на Фушими Инари, свещените елени край Големия Буда и, по желание, чаена церемония в кимоно',
          linkText: '',
          link: '',
        },
        image: highlightImage('kyoto', 'Червените порти на Фушими Инари в Киото'),
      },
      {
        lead: 'Осака:',
        title: {
          text: 'замъкът на Тойотоми Хидейоши и гледката от кулата към целия град',
          linkText: '',
          link: '',
        },
        image: highlightImage('osaka', 'Замъкът на Осака над цъфнали вишни'),
      },
    ],
    included: [
      'Трансфери от и до летището на първия и последния ден',
      'Организиран транспорт Токио – Хаконе (ден 4) и Киото – Нара – Осака (ден 7)',
      'Обществен транспорт Хаконе – Киото (включва дневен пас за лифта на място и пътуване с влак стрела)',
      'Настаняване в стандартни хотели в двойна стая със закуска',
      'Представител от Amelia Travel',
      'Местен екскурзовод на български език',
      'Входни такси за забележителностите по програма',
      'Медицинска застраховка',
    ],
    notIncluded: [
      'Самолетни билети от и до България',
      'Предплатени индивидуални карти за обществен транспорт в Токио, Киото, Кобе и Осака - около 120 EUR',
      'Входна такса за teamLab Borderless, Токио - около 25 EUR',
      'Урок по суши, Токио (по желание) - около 75 EUR',
      'Кимоно и чаена церемония, Киото (по желание) - около 60 EUR',
      'Последна вечеря на круиз Concerto в Кобе - около 80 EUR',
      'Доплащане за единична стая - 410 EUR',
      'Храна и напитки, неспоменати в програмата',
      'Застраховка „Отмяна на пътуване“',
      'Лични разходи',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Добре дошли в Токио',
        description:
          'Пътешествието започва в Токио – град, в който небостъргачи, малки светилища и тесни улички с фенери съжителстват на една пресечка разстояние. След пристигането се настаняваме в хотела и имаме време да си поемем дъх след дългия полет. Вечерта се събираме за първи път, за да се запознаем и да си разкажем какво ни очаква през следващите дни. Които желаят, могат да продължат заедно на вечеря в някой от местните ресторанти.',
        accommodation: 'Хотел в Токио',
        meals: [],
      },
      {
        day: 2,
        title: 'Токио – между гората и неона',
        description:
          'Сутринта влизаме в Мейджи Джингу през висока дървена порта и градът изведнъж утихва. Светилището е посветено на император Мейджи и е скрито в гора, засадена с дървета, дарени от цяла Япония. Само на няколко минути оттук е Хараджуку – кварталът на младежката мода, където имаме време за магазини и обяд. Следобед имаме свободно време или, по желание, посещаваме teamLab Borderless – музей без карта, в който светлината се движи по стените и преминава от зала в зала. По желание може да се включим и в урок по суши. Вечерта завършва в Шинджуку, сред неонови реклами и тесни улички с миниатюрни барове.',
        descriptionHighlights: [
          { term: 'Мейджи Джингу' },
          { term: 'Хараджуку' },
          { term: 'teamLab Borderless' },
          { term: 'урок по суши' },
          { term: 'Шинджуку' },
        ],
        accommodation: 'Хотел в Токио',
        meals: ['закуска (урокът по суши и teamLab Borderless не са включени в цената)'],
      },
      {
        day: 3,
        title: 'Токио – по следите на стария Едо',
        description:
          'Днес откриваме старото лице на Токио. До 1868 г. градът се е казвал Едо и оттук шогуните са управлявали Япония повече от два века и половина. Духът на онова време се усеща най-силно в Асакуса, някогашния квартал на търговци, занаятчии и театри. Минаваме под огромния червен фенер на портата Каминаримон и по търговската уличка Накамисе, пълна с ветрила, сладки и оризови бисквити, стигаме до Сенсо-джи, най-стария храм в града.\n\nСпоред легендата през 628 г. двама братя рибари извадили от река Сумида златна статуетка на Канон, богинята на милосърдието, и храмът бил издигнат в нейна чест. И днес хората се спират при голямата кадилница отпред, защото вярват, че димът носи здраве, и теглят листчета с предсказания. От брега на реката се вижда и съвсем друго Токио – кулата Скайтрий, висока 634 метра. Следобед се разхождаме из пазара Амейоко, израснал след войната под железопътната линия, където търговците и днес подвикват цените си на минувачите.',
        descriptionHighlights: [
          { term: 'Асакуса' },
          { term: 'портата Каминаримон' },
          { term: 'Накамисе' },
          { term: 'Сенсо-джи' },
          { term: 'кулата Скайтрий' },
          { term: 'пазара Амейоко' },
        ],
        accommodation: 'Хотел в Токио',
        meals: ['закуска'],
      },
      {
        day: 4,
        title: 'Планината Фуджи и езерото Кавагучико',
        description:
          'Оставяме Токио зад гърба си и пътуваме към Фуджи – свещената планина, вдъхновявала поклонници, поети и художници в продължение на векове. Спираме край езерото Кавагучико, откъдето в ясно време се открива една от най-красивите гледки към върха, а при тихо време той се оглежда във водата. Имаме време за разходка по брега и за много снимки. Следобед продължаваме към Хаконе, планински край, прочут с горещите си минерални извори. Тук нощуваме и забавяме темпото.\n\nПътуваме с малък багаж за една нощ, а големите куфари изпращаме направо в хотела в Киото.',
        descriptionHighlights: [
          { term: 'Фуджи' },
          { term: 'езерото Кавагучико' },
          { term: 'Хаконе' },
        ],
        accommodation: 'Хотел в Хаконе',
        meals: ['закуска'],
      },
      {
        day: 5,
        title: 'Хаконе – Киото',
        description:
          'Сутринта се качваме на въжената линия на Хаконе и се носим над Овакудани – вулканична долина, в която от земята още излиза пара. Местните казват, че черните яйца, сварени в горещите ѝ извори, удължават живота със седем години. След това се качваме на корабче по езерото Аши, заобиколено от гористи хълмове, с червена порта тории на самия бряг. От Одавара влакът стрела Шинкансен ни отвежда до Киото за малко повече от два часа. Вечерта посрещаме в старата императорска столица.',
        descriptionHighlights: [
          { term: 'Овакудани' },
          { term: 'езерото Аши' },
          { term: 'Шинкансен' },
        ],
        accommodation: 'Хотел в Киото',
        meals: ['закуска'],
      },
      {
        day: 6,
        title: 'Киото – хиляди порти и чаша чай',
        description:
          'Започваме от Фушими Инари, светилището на божеството на ориза и благоденствието. Хиляди яркочервени порти се редят една след друга нагоре по склона, всяка дарена от човек или фирма с молитва или благодарност. После, по желание, обличаме кимоно и сядаме на чаена церемония, в която всяко движение има значение, а бързането няма място. Продължаваме към Кийомизу-дера, храма с прочутата дървена тераса над склона, откъдето Киото се вижда като на длан. Около него се вият стари улички с чайни и работилници за керамика.',
        descriptionHighlights: [
          { term: 'Фушими Инари' },
          { term: 'чаена церемония' },
          { term: 'Кийомизу-дера' },
        ],
        accommodation: 'Хотел в Киото',
        meals: ['закуска (кимоното и чаената церемония не са включени в цената)'],
      },
      {
        day: 7,
        title: 'Нара – Осака',
        description:
          'Пътуваме до Нара, първата постоянна столица на Япония. В парка ѝ свободно се разхождат елени, които от векове се смятат за пратеници на боговете, а някои дори се покланят за бисквитка. Сред тях се издига Тодай-джи, една от най-големите дървени сгради в света, в която седи Големият Буда – бронзова статуя, висока около 15 метра. Храмът е от VIII век, когато Нара е била столица и будизмът се е утвърждавал в страната, а днес е част от световното наследство на ЮНЕСКО. Следобед продължаваме към Осака, третия по население град в Япония. Векове наред тя е била големият търговски център на страната: през пристанището ѝ е минавал оризът от цялата страна, а търговците са определяли ритъма на града. И днес Осака е по-непринудена и по-шумна от Киото, а хората ѝ са известни с чувството си за хумор.',
        descriptionHighlights: [
          { term: 'Нара' },
          { term: 'Тодай-джи' },
          { term: 'Големият Буда' },
          { term: 'Осака' },
        ],
        accommodation: 'Хотел в Осака',
        meals: ['закуска'],
      },
      {
        day: 8,
        title: 'Осака',
        description:
          'Последният ни цял ден започва при замъка на Осака, построен през XVI век от Тойотоми Хидейоши – пълководеца, обединил Япония. Разхождаме се край рововете и масивните каменни стени и се качваме в кулата, откъдето се вижда целият град. Следобедът е свободен за разходка и последни покупки. Вечерта се събираме на прощална вечеря на круиза Concerto в Кобе и вдигаме тост за всичко преживяно заедно.',
        descriptionHighlights: [{ term: 'замъка на Осака' }, { term: 'круиза Concerto' }],
        accommodation: 'Хотел в Осака',
        meals: ['закуска (прощалната вечеря не е включена в цената)'],
      },
      {
        day: 9,
        title: 'Довиждане, Япония',
        description:
          'След закуска идва време за последни покупки и сбогуване, според часа на полета. От Осака поемаме към дома с пълни куфари, много снимки и нови приятелства.',
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    gallery: [
      photo('01_mount-fuji-sunset', 'Планината Фуджи над езеро по залез'),
      photo('02_pagoda-cherry-blossom', 'Червена пагода сред цъфнали вишни'),
      photo('03_fushimi-inari-gates', 'Алея под червените порти на Фушими Инари, Киото'),
      photo('04_tokyo-neon-street', 'Неонови реклами на оживена улица в Токио през нощта'),
      photo('05_sensoji-gate', 'Портата Ходзомон и кадилницата на храма Сенсо-джи, Токио'),
      photo(
        '06_kyoto-pagoda-autumn',
        'Пагодата на Кийомизу-дера сред червени есенни кленове, Киото',
      ),
      photo('07_kimono-parasol', 'Жена в кимоно с традиционен чадър'),
      photo('08_osaka-castle', 'Замъкът на Осака над цъфнали вишни'),
      photo('09_paper-lanterns', 'Светещи хартиени фенери с японски надписи'),
      photo('10_daruma-dolls', 'Червени фигурки дарума'),
    ],
    // No tour questions yet: the heading and intro keep the tab in Bulgarian, and the booking and
    // cancellation question is added to every tour.
    faq: {
      heading: 'Често задавани въпроси за Япония',
      intro: 'Практична информация преди да потеглиш за Япония.',
      items: [],
    },
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Пътуване до Япония за жени – Токио, Киото и Осака | Amelia Travel',
      description:
        'Япония в малка група само за жени: 9 дни в Токио, Хаконе, Киото, Нара и Осака, с гледки към Фуджи, портите на Фушими Инари и влак стрела.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/japan-tour/',
    },
    departureReturn: {
      departure: 'Летище Токио',
      return: 'Летище Осака',
    },
  };
}

// Amelia's Namibia tour shares its photography with Omaya's women-only Namibia tour.
function createAmeliaNamibiaTour(): TourDetailContent {
  const photo = (file: string, alt: string, width: number, height: number): TourImage => ({
    src: `${NAMIBIA_WOMEN_ASSET_BASE}/${file}.webp`,
    alt,
    width,
    height,
  });

  return {
    id: 'amelia-namibia-tour',
    slug: 'namibia-tour',
    title: 'Намибия и Южна Африка: от Седерберг до Етоша',
    fitnessLevel: 'Easy',
    destination: {
      country: 'Намибия',
      region:
        'Кейптаун, Седерберг, река Ориндж, Фиш Ривър, Кетмансхуп, Сосусвлей, Свакопмунд, Шпицкопе, Еронго, Етоша, Виндхук',
      startLocation: 'София',
      endLocation: 'София',
    },
    category: 'Само за жени',
    duration: {
      days: 13,
      nights: 12,
    },
    price: {
      amount: 3050,
      currency: 'EUR',
      unit: 'човек',
    },
    groupSize: {
      min: 10,
      max: 16,
    },
    departures: [
      { date: '2027-05-01', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-05-15', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-10-16', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-11-24', ageGroupLabel: 'Група 40-65 г.' },
    ],
    departuresNote:
      'Организираме всяко пътуване в две дати, за да пътувате с жени на сходна възраст и в сходен етап от живота.',
    heroImage: photo('Fish_River_Canyon_hero', 'Каньонът Фиш Ривър, Намибия', 2576, 1449),
    cardImage: photo('Sossusvlei_dune-card', 'Червена дюна в Сосусвлей, Намибия', 1717, 2576),
    introduction: [
      'От Кейптаун до Виндхук по суша – през ръждиво червените скали на Седерберг и по поречието на река Ориндж, покрай величествения каньон Фиш Ривър, червените дюни на Сосусвлей и атлантическото крайбрежие при Свакопмунд, чак до саваните на Етоша, където дивите животни се събират около водоемите.',
      'Това е пътуване за хората, които вярват, че опознаването на една страна започва по пътя - с неочакваните спирки, променящите се пейзажи и срещите по пътя. От планини, пазещи древни скални рисунки, през пустинни гледки сякаш от друга планета, до мъгливия атлантически бряг и дивата природа на африканската савана - всеки ден носи нещо различно.',
      'Пътуваме в малка група с автомобил, шофьор и местен гид, а за нощувките сме подбрали лоджове, бунгала и къщи за гости, които ни позволяват да усетим различните лица на Южна Африка и Намибия.',
    ],
    highlights: [
      {
        title: {
          text: 'Фиш Ривър Каньон – Величествени гледки към един от най-впечатляващите каньони в Африка.',
          linkText: '',
          link: '',
        },
        image: namibiaWomenHighlightImage('Fish_River_Canyon2', 'Каньонът Фиш Ривър'),
      },
      {
        title: {
          text: 'Дюните на Дедвлей и Дюна 45 – Огромни червени пясъчни дюни и сюрреалистични пустинни пейзажи',
          linkText: '',
          link: '',
        },
        image: namibiaWomenHighlightImage('Dune_45', 'Дюна 45 в пустинята Намиб'),
      },
      {
        title: {
          text: 'Свакопмунд и атлантическото крайбрежие',
          linkText: '',
          link: '',
        },
        image: namibiaWomenHighlightImage('Swakopmund', 'Свакопмунд на атлантическото крайбрежие'),
      },
      {
        title: {
          text: 'Шпицкопе – гранитните върхове, които се издигат внушително над равнините на Намиб.',
          linkText: '',
          link: '',
        },
        image: namibiaWomenHighlightImage('Spitzkoppe2', 'Гранитните върхове на Шпицкопе'),
      },
      {
        title: {
          text: 'Сафари в национален парк Етоша',
          linkText: '',
          link: '',
        },
        image: namibiaWomenHighlightImage('Etosha', 'Диви животни в Национален парк Етоша'),
      },
    ],
    included: [
      'Транспорт по целия маршрут с 20-местен микробус Toyota Coaster',
      'Шофьор и местен гид',
      'Гориво, пътни и транзитни такси, както и необходимите разрешителни за превоз',
      '12 нощувки в посочените места за настаняване',
      'Храненията, изрично посочени в окончателната програма',
      'Живописна разходка по ръба на каньона Фиш Ривър',
      'Посещение на Гората на колчанните дървета и Игрището на великаните',
      'Посещение на Дюна 45, трансфер с 4x4 до Дедвлей и посещение на каньона Сесрием',
      'Пешеходна разходка из пустинята с местен експерт',
      'Разходка в Шпицкопе с гид',
      'Целодневно сафари в Национален парк Етоша',
      'Представителка на Amelia Travel',
      'Медицинска застраховка',
    ],
    notIncluded: [
      'Международни полети и летищни такси',
      'Визи, ако са необходими за вашето гражданство',
      'Обеди и вечери, които не са изрично посочени като включени',
      'Допълнителни занимания в Свакопмунд и на други места по маршрута',
      'Бакшиши за шофьора, гида и обслужващия персонал',
      'Услуги на носачи на багаж',
      'Застраховка „Отмяна на пътуване“',
      'Лични разходи',
      'Доплащане за единична стая - 380 EUR; броят на единичните стаи е ограничен',
    ],
    itinerary: [
      {
        day: 1,
        title: 'София – Кейптаун',
        description: 'Тръгваме заедно от София към Кейптаун. Настаняване и нощувка в Кейптаун.',
        accommodation: 'Хотел в Кейптаун',
        meals: [],
      },
      {
        day: 2,
        title: 'Кейптаун – Ситрусдал (Седерберг)',
        description:
          'След закуска се срещаме с нашия местен представител и потегляме на север към Седерберг – отдалечен планински район в Западен Кейп, на около два часа път от града. Тук скалите напомнят на изпечена глина, а по тях са оцелели рисунки, оставени от народа сан преди векове. Когато завали, долините се събуждат с аромата на финбош – местната храстова растителност, характерна за този край. Районът е известен с пешеходните маршрути сред пясъчниковите скали, естествените скални басейни и впечатляващите образувания като Малтийския кръст и арката Волфберг. Тук се отглежда и ройбос – прочутият южноафрикански чай. Седерберг предлага тишина, чист планински въздух и звездно небе далеч от оживените туристически маршрути.',
        descriptionHighlights: [
          { term: 'Седерберг' },
          { term: 'Малтийския кръст' },
          { term: 'арката Волфберг' },
          { term: 'ройбос' },
        ],
        accommodation: 'Самостоятелни къщички край Ситрусдал',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 3,
        title: 'Ситрусдал – река Ориндж (границата с Намибия)',
        description:
          'Продължаваме на север и преминаваме границата с Намибия. Следобедът е свободен край река Ориндж – най-дългата река в Южна Африка. Тя извира от планините Дракенсберг в Лесото, образува част от границата между Южна Африка и Намибия и носи живот в един от най-суровите райони на континента. Сред пустинните пейзажи се срещат и лозови насаждения, а реката предлага възможности за рафтинг, каяк и разходки с лодка. Любопитен факт: в продължение на милиони години реката е пренасяла диаманти от района на Кимбърли към атлантическото крайбрежие и така са се образували прочутите диамантени находища на Намибия.',
        descriptionHighlights: [{ term: 'река Ориндж' }],
        accommodation: 'Бунгала край река Ориндж',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 4,
        title: 'Река Ориндж – каньонът Фиш Ривър – Кетмансхуп',
        description:
          'Днес ни очаква едно от природните чудеса на Африка – каньонът Фиш Ривър, най-големият на континента и вторият по големина в света. Той се простира на около 160 км, достига до 27 км ширина и до 550 м дълбочина. Скалните му пластове разкриват геоложка история, обхващаща около 1,5 милиарда години. Правим живописна разходка по ръба на каньона, откъдето се откриват впечатляващи гледки към огромния скалист пейзаж. Вечерта пристигаме в Кетмансхуп, известен като столицата на Южна Намибия. Градът е основан през 1860 г. и е разположен по трасето на Транснамибийската железница. Тук все още могат да се видят сгради от немския колониален период, а местният музей се помещава в стара църква.',
        descriptionHighlights: [{ term: 'каньонът Фиш Ривър' }, { term: 'Кетмансхуп' }],
        accommodation: 'Къща за гости в Кетмансхуп',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 5,
        title: 'Кетмансхуп – Сесрием (пустинята Намиб)',
        description:
          'Сутринта посещаваме две от забележителностите на Южна Намибия. Гората на колчанните дървета изглежда като от приказка – стотици причудливи дървета с разклонени корони, които местните жители традиционно са използвали за изработване на колчани за стрели. Съвсем наблизо е Игрището на великаните (Giant’s Playground) – огромни вулканични скали, натрупани една върху друга, сякаш поставени от гигантска ръка. Между тях се образуват естествени лабиринти, а необичайните форми създават чудесни възможности за снимки. След това продължаваме към Сесрием – отправна точка за посещение на дюните на Сосусвлей, където се намират някои от най-впечатляващите пейзажи на пустинята Намиб.',
        descriptionHighlights: [
          { term: 'Гората на колчанните дървета' },
          { term: 'Игрището на великаните (Giant’s Playground)' },
          { term: 'Сесрием' },
        ],
        accommodation: 'Бунгала край Сесрием',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 6,
        title: 'Сосусвлей, Дедвлей и каньонът Сесрием',
        description:
          'Денят, заради който мнозина идват в Намибия. Навлизаме в сърцето на пустинята Намиб, сред червени и оранжеви дюни – пейзаж, който изглежда почти нереален. Дюна 45 – наречена така заради местоположението си на около 45 км от Сесрием, тя е известна с елегантната си форма и често е определяна като една от най-снимваните дюни в света. Висока е около 80 м, а сравнително полегатият ѝ склон я прави по-достъпна за изкачване от по-високите дюни в района. Дедвлей (Dead Vlei, „Мъртвото блато“) – 4x4 трансфер ни отвежда до древна глинеста котловина, която някога е била оазис. Когато реката промени коритото си, мястото пресъхна и дърветата останаха без вода. Днес, около 900 години по-късно, почернелите им стволове все още стоят там – сухият климат ги е запазил от разлагане. Черните дървета на фона на бялата глина и червените дюни са сред най-снимваните гледки в Африка. Каньонът Сесрием – тесен пролом, издълбан от река Цаухаб в продължение на милиони години. Разхождаме се сред скалните му стени и тесни проходи. Името му идва от африканс „ses riem“ – „шест ремъка“: ранните заселници връзвали шест кожени ремъка един за друг, за да спуснат съдове до водата на дъното.',
        descriptionHighlights: [
          { term: 'Дюна 45' },
          { term: 'Дедвлей (Dead Vlei, „Мъртвото блато“)' },
          { term: 'Каньонът Сесрием' },
        ],
        accommodation: 'Бунгала край Сесрием',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 7,
        title: 'Сесрием – Тропикът на Козирога – Свакопмунд',
        description:
          'Сутринта тръгваме на пешеходна разходка из пустинята с местен експерт, който ще ни покаже как растенията и животните се приспособяват към един от най-сухите райони на планетата. По пътя на запад спираме при Тропика на Козирога – географски паралел на около 23°26′ южна ширина. Това е най-южната географска ширина, на която Слънцето може да бъде точно над главата на наблюдателя – по време на декемврийското слънцестоене. Следобед пристигаме в Свакопмунд – крайбрежен град, разположен между дюните на Намиб и студените води на Атлантическия океан. Градът изненадва с палмовите си улици, немската колониална архитектура и мъглата, която идва от океана сутрин. Кафенетата, сладкарниците и малките музеи му придават почти европейски вид – рядкост насред африканската пустиня.',
        descriptionHighlights: [
          { term: 'пешеходна разходка из пустинята с местен експерт' },
          { term: 'Тропика на Козирога' },
          { term: 'Свакопмунд' },
        ],
        accommodation: 'Хотел в Свакопмунд',
        meals: ['закуска'],
      },
      {
        day: 8,
        title: 'Свакопмунд – свободен ден',
        description:
          'Ден, който всеки може да организира според интересите си. Свакопмунд е една от най-популярните дестинации за приключенски занимания в Намибия. Можете да опитате сандборд по дюните, да покарате АТВ, да се отправите на панорамен полет над пустинята и крайбрежието или просто да се разходите по брега и да опитате местната кухня. Нашият водач ще ви помогне с информация за допълнителните занимания и възможностите за резервация. Те се заплащат отделно.',
        accommodation: 'Хотел в Свакопмунд',
        meals: ['закуска'],
      },
      {
        day: 9,
        title: 'Свакопмунд – Шпицкопе – Омаруру (планината Еронго)',
        description:
          'Пътуваме навътре в страната към Шпицкопе – група гранитни върхове, които се издигат внушително над равнините на Намиб. Главният връх е толкова характерен, че го наричат „Матерхорнът на Африка“. Заедно с местен гид обикаляме между гигантските скали, където са запазени рисунки, оставени от народа сан преди хилядолетия. Вечерта пристигаме в планината Еронго – гранитен масив с вулканичен произход, известен с причудливите си скали и с дивите животни: куду, зебри, малките скачащи антилопи клипшпрингер и десетки видове птици.',
        descriptionHighlights: [
          { term: 'Шпицкопе' },
          { term: '„Матерхорнът на Африка“' },
          { term: 'планината Еронго' },
        ],
        accommodation: 'Лодж край Омаруру',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 10,
        title: 'Омаруру – Етоша',
        description:
          'Продължаваме на север към района на Национален парк Етоша – една от най-известните сафари дестинации в Африка. Паркът е дом на лъвове, слонове, жирафи, бели и черни носорози и множество видове антилопи. В сухия сезон животните често се събират около водоемите, което създава добри възможности за наблюдение.',
        descriptionHighlights: [{ term: 'Национален парк Етоша' }],
        accommodation: 'Бунгала край Национален парк Етоша',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 11,
        title: 'Сафари в Национален парк Етоша',
        description:
          'Посвещаваме целия ден на сафари в Национален парк Етоша. Обикаляме от водоем на водоем в търсене на дивите животни на Африка, а гидът ни разказва за поведението им и за живота в саваната. Вечерта нощуваме в района на парка.',
        accommodation: 'Бунгала в района на Етоша',
        meals: ['закуска', 'вечеря'],
      },
      {
        day: 12,
        title: 'Етоша – Виндхук',
        description:
          'След закуска потегляме към Виндхук, столицата на Намибия. Следобедът е свободен за разходка из града.',
        accommodation: 'Хотел във Виндхук',
        meals: ['закуска'],
      },
      {
        day: 13,
        title: 'Виндхук – София',
        description: 'Трансфер до летището и полет обратно към София.',
        accommodation: null,
        meals: ['закуска'],
      },
    ],
    // In route order, Cape Town to Etosha.
    gallery: [
      photo('Cape_town', 'Кейптаун, Южна Африка', 1717, 2576),
      photo('Cederberg', 'Планината Седерберг, Западен Кейп', 2576, 1717),
      photo('Fish_River_Canyon2', 'Каньонът Фиш Ривър', 1717, 2576),
      photo('Quiver_Tree_Forest', 'Гората на колчанните дървета край Кетмансхуп', 1717, 2576),
      photo('Dune_45', 'Дюна 45 в пустинята Намиб', 2576, 1718),
      photo('Deadvlei', 'Изсъхналите дървета в Дедвлей', 2576, 1717),
      photo('Sesriem_Canyon', 'Каньонът Сесрием', 1940, 2576),
      photo('Namib_desert', 'Пустинята Намиб', 2576, 1717),
      photo('Tropic_of_Capricorn', 'Табелата на Тропика на Козирога', 2576, 1932),
      photo('Swakopmund', 'Свакопмунд на атлантическото крайбрежие', 2576, 1997),
      photo('Spitzkoppe', 'Гранитните върхове на Шпицкопе', 2576, 1932),
      photo('Spitzkoppe2', 'Шпицкопе', 1717, 2576),
      photo('Erongo_mountains', 'Планината Еронго', 2576, 1717),
      photo('Etosha', 'Диви животни в Национален парк Етоша', 2576, 1450),
      photo('Etosha2', 'Национален парк Етоша', 2576, 1506),
    ],
    faq: {
      heading: 'Често задавани въпроси за Намибия и Южна Африка',
      intro: 'Практична информация преди да потеглиш за Намибия и Южна Африка.',
      items: [
        {
          question: 'Какво прави това пътуване „само за жени“ и кой ще води групата?',
          answer: [
            'За нас разликата е преди всичко в атмосферата. Някои идват сами, други с приятелка, а след няколко дни вече сме компания от жени с общи интереси, избрали да преживеят точно тази дестинация заедно.',
            'Има неща, които друга жена разбира без обяснение – че си уморена, че днес просто искаш да си починеш в свободния следобед, че ти се говори за неща, които може би не би споделила в смесена група. И че, разбира се, ти трябва поне една свястна снимка.',
            'От София тръгвате заедно с представителка на Amelia Travel, която е с групата през цялото пътуване. В Южна Африка и Намибия към нас се присъединява местна екскурзоводка, която познава региона в детайли.',
            'Единственото изключение от женския екип са шофьорите, които може да са мъже. Те са опитни и проверени професионалисти, но не са част от групата, с която прекарвате дните си.',
            'Ако не си сигурна дали това е твоето пътуване, пиши ни. Ще го обсъдим.',
          ],
        },
        {
          question: 'За кого е подходящо това пътуване?',
          answer: [
            'За жени, които обичат природата, дългите пътувания по суша и смяната на пейзажите. Не се изисква специална физическа подготовка – разходките са леки до умерени, а изкачването на Дюна 45 е по желание. Трябва обаче да сте готови за дълги преходи с автомобила в някои от дните.',
          ],
        },
        {
          question: 'Колко души пътуват в групата?',
          answer: [
            'До 16 участнички плюс представителка на Амелия, която е с групата през цялото пътуване.',
          ],
        },
        {
          question: 'На какъв език е гидът?',
          answer: [
            'Местният гид говори английски. Представителката на Амелия е с групата през цялото време и помага с превода и организацията.',
          ],
        },
        {
          question: 'С какъв транспорт се пътува?',
          answer: [
            'С 20-местен микробус Toyota Coaster с шофьор и гид. В него има достатъчно място за групата и багажа. Част от пътищата в Намибия са чакълести, а разстоянията между спирките са големи.',
          ],
        },
        {
          question: 'Къде ще нощуваме?',
          answer: ['В подбрани лоджове, бунгала, къщи за гости и хотели.'],
        },
        {
          question: 'Подходящо ли е за жени, които пътуват сами?',
          answer: [
            'Да. Можете да поделите стая с друга участничка или да заявите единична стая срещу доплащане. Броят на единичните стаи в групата е ограничен, затова е добре да ги заявите по-рано.',
          ],
        },
        {
          question: 'Кои хранения са включени?',
          answer: [
            'Всички закуски и повечето вечери, както е посочено в програмата по дни. Обедите не са включени – обикновено спираме по пътя, а в Свакопмунд и Виндхук можете да изберете сами къде да се храните.',
          ],
        },
        {
          question: 'Нужна ли ми е виза?',
          answer: [
            'За Южна Африка – не. От октомври 2025 г. българските граждани влизат без виза за до 90 дни.',
            'За Намибия – да. От април 2025 г. българските граждани се нуждаят от виза, която може да се получи при пристигане или да се заяви онлайн предварително. Тъй като влизаме в Намибия по суша, препоръчваме визата да се заяви онлайн преди пътуването – ще ви помогнем с документите.',
          ],
        },
        {
          question: 'Какви са изискванията за паспорта?',
          answer: [
            'Паспортът трябва да е валиден поне 6 месеца след датата на връщане и да има няколко празни страници за печатите.',
          ],
        },
        {
          question: 'Нужна ли е застраховка?',
          answer: [
            'Медицинската застраховка е включена в цената – ние се грижим за нея. Препоръчваме допълнително да сключите застраховка „Отмяна на пътуване“.',
          ],
        },
        {
          question: 'Нужни ли са ваксини?',
          answer: [
            'За Намибия няма задължителни ваксини. Преди пътуването се консултирайте с личния си лекар или в РЗИ, особено относно профилактика срещу малария за района на Етоша.',
          ],
        },
        {
          question: 'Какво време да очакваме?',
          answer: [
            'Денем обикновено е топло и слънчево, но сутрините и вечерите в пустинята могат да бъдат студени – с разлика от над 15 °C между деня и нощта. В Свакопмунд е по-прохладно, често с мъгла от океана.',
            'Сухият сезон в Намибия, от май до октомври, е особено подходящ за наблюдение на диви животни, тъй като те се събират около водоемите в Етоша. През този период условията обикновено са благоприятни и за разходки из пустинята, но температурите могат да се различават значително между деня и нощта. В Кейптаун летните максимални температури са около 28 °C, а зимните – около 18 °C. В пустинните райони е добре да сте подготвени както за топли дни, така и за студени вечери и сутрини.',
          ],
        },
        {
          question: 'Какъв багаж да взема?',
          answer: [
            'До 20 кг на човек, в мека чанта или сак – твърди куфари не се побират в багажника на автомобила. Вземете леки дишащи дрехи, топъл пуловер или яке, удобни обувки за ходене, шапка, слънчеви очила, слънцезащитен крем, бански и адаптер за контакти.',
          ],
        },
        {
          question: 'Каква е местната кухня?',
          answer: [
            'Намибийската кухня съчетава германски и южноафрикански влияния. Сред характерните ястия са месото на скара, капана (печено месо, продавано на улични сергии), потийекос (бавно задушено месо със зеленчуци) и пресните морски дарове по крайбрежието. Повечето хранителни режими и непоносимости могат да бъдат съобразени, ако ни предупредиш предварително. Просто ни кажи още при резервацията и ще се погрижим да уведомим местните ни партньори.',
          ],
        },
        {
          question: 'С какви пари да пътувам?',
          answer: [
            'В Южна Африка се плаща с южноафрикански ранд, а в Намибия – с намибийски долар. Рандът се приема и в Намибия. Visa и Mastercard се приемат почти навсякъде и има банкомати. American Express и Diners в Намибия не се приемат.',
          ],
        },
        {
          question: 'Какво е прието за бакшишите?',
          answer: [
            'Бакшишите не са включени в цената. В ресторантите обичайно се оставят 10–15%. Представителката на Амелия ще ви даде ориентир за шофьора и гида в края на пътуването.',
          ],
        },
        {
          question: 'Има ли интернет по време на пътуването?',
          answer: [
            'Повечето места за настаняване предлагат Wi-Fi, но в пустинните райони и в Етоша връзката може да е слаба или само на рецепцията.',
          ],
        },
        {
          question: 'Какво още е полезно да знам?',
          answer: [],
          bullets: [
            'Настаняване: при липса на свободни места е възможно някое от местата за настаняване да бъде заменено с друго от същия клас.',
            'Пътуване по суша: част от пътищата в Намибия са чакълести, а разстоянията между спирките са големи. Предвидете продължителни часове в автобуса в някои дни.',
            'Чешмяна вода: в повечето градски райони е годна за пиене.',
          ],
        },
        {
          question: 'Какви са контактите и напрежението?',
          answer: ['Вземете адаптер за контактите.'],
          bullets: ['Тип контакти: D, M и G', 'Напрежение: 220 V', 'Честота: 50 Hz'],
        },
      ],
    },
    enquiry: {
      enabled: false,
      cta: 'Изпрати запитване',
    },
    seo: {
      title: 'Намибия и Южна Африка: от Седерберг до Етоша | Amelia Travel',
      description:
        '13-дневно пътуване само за жени от Кейптаун до Виндхук: Седерберг, Фиш Ривър, дюните на Сосусвлей, Свакопмунд, Шпицкопе и сафари в Етоша.',
    },
    source: {
      legacyUrl: 'https://ameliatravel.bg/tour-item/namibia-tour/',
    },
    departureReturn: {
      departure: 'Летище София',
      return: 'Летище София',
    },
  };
}

function createMoroccoWomenOnlyTour(): TourDetailContent | undefined {
  const moroccoTour = TOUR_DETAIL_CONTENT.find((tour) => tour.slug === 'morocco-tour');

  if (!moroccoTour) {
    return undefined;
  }

  return {
    ...moroccoTour,
    id: MOROCCO_WOMEN_ONLY_TOUR_SLUG,
    slug: MOROCCO_WOMEN_ONLY_TOUR_SLUG,
    title: 'Morocco – Blue Cities & Golden Dunes | Women only',
    category: 'Women only',
    fitnessLevel: 'Easy',
    heroImage: {
      ...moroccoTour.heroImage,
      src: `${MOROCCO_WOMEN_ASSET_BASE}/morocco-women-only-bgr.webp`,
      alt: 'Women-only Morocco tour landscape',
      // The spread carries Morocco's dimensions, but this is a different file.
      width: 1600,
      height: 921,
    },
    gallery: moroccoTour.gallery.map((image, index) =>
      index === 2
        ? {
            ...image,
            src: `${MOROCCO_WOMEN_ASSET_BASE}/gallery/morocco-women-only-gallery-03.webp`,
            alt: 'Women-only Morocco tour gallery image 3',
          }
        : image,
    ),
    faq: moroccoTour.faq && {
      ...moroccoTour.faq,
      items: [
        {
          question: 'What makes this a women-only tour, and who will be leading the group?',
          answer: [
            "This tour is designed exclusively for women, creating a relaxed, supportive atmosphere where you can travel freely and connect with like-minded women along the way. You'll be guided by a local female guide and accompanied by a woman from the Omaya Travel team throughout the trip, so female support is with you at every stage.",
            "The one exception is transport: local drivers, who are contracted separately for ground transport, may be men. They're experienced, vetted professionals, but are not part of the core guiding team you'll be spending your days with.",
            'Not sure if this is the right fit for you? Our team is happy to talk it through and help you find the best tour for your trip.',
          ],
        },
        ...moroccoTour.faq.items.slice(1),
      ],
    },
    seo: {
      title: 'Morocco – Blue Cities & Golden Dunes | Women only | Omaya Travel',
      description:
        'Women-only Morocco tour through blue cities, imperial medinas, Sahara dunes and the High Atlas.',
    },
    source: {
      legacyUrl: 'https://omayatravel.com/tour-item/tour-item-morocco-women-only-tour/',
    },
  };
}

function createMoroccoSoloTravellersTour(): TourDetailContent | undefined {
  const moroccoTour = TOUR_DETAIL_CONTENT.find((tour) => tour.slug === 'morocco-tour');

  if (!moroccoTour) {
    return undefined;
  }

  return {
    ...moroccoTour,
    id: MOROCCO_SOLO_TRAVELLERS_TOUR_SLUG,
    slug: MOROCCO_SOLO_TRAVELLERS_TOUR_SLUG,
    title: 'Morocco – Blue Cities & Golden Dunes | Solo Travellers only',
    category: 'Solo Traveller Only',
    fitnessLevel: 'Easy',
    heroImage: {
      ...moroccoTour.heroImage,
      src: `${MOROCCO_SOLO_ASSET_BASE}/Morocco-Solo-Travelers-bgr.webp`,
      alt: 'Solo travellers Morocco tour landscape',
      // The spread carries Morocco's dimensions, but this is a different file.
      width: 1600,
      height: 1067,
    },
    price: {
      amount: 2550,
      currency: 'EUR',
      unit: 'person',
    },
    departures: ['2027-04-15', '2027-10-07'],
    // Everyone travels alone, so the single room is part of the price rather than a supplement.
    included: [
      'Accommodation as described',
      'Your own room every night, and your own tent at the desert camp',
      'Activities as mentioned',
      'Ground transport',
      'One local guide for all 12 days',
      'Meals according to the daily description',
      'Omaya Travel representative',
    ],
    notIncluded: moroccoTour.notIncluded.filter((item) => item !== 'Single room supplement'),
    faq: moroccoTour.faq && {
      ...moroccoTour.faq,
      items: [
        ...moroccoTour.faq.items.slice(0, 1),
        {
          question: 'Will I have my own room?',
          answer: [
            'Yes. You get your own room every night, and your own tent at the desert camp, all included in the price. There’s no single supplement to add.',
          ],
        },
        ...moroccoTour.faq.items.slice(1),
      ],
    },
    seo: {
      title: 'Morocco – Blue Cities & Golden Dunes | Solo Travellers only | Omaya Travel',
      description:
        'Solo travellers Morocco tour through blue cities, imperial medinas, Sahara dunes and the High Atlas.',
    },
    source: {
      legacyUrl: 'https://omayatravel.com/tour-item/tour-item-morocco-solo-travellers-tour/',
    },
  };
}
