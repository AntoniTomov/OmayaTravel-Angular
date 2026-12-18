import { SiteId } from '../../../sites/site.types';
import {
  BLOG_POST_SUMMARIES,
  BlogPostSummary,
  blogPostSummariesForSite,
} from './blog-summary-content';
import { PUBLIC_TOURS } from './tour-departures';
import { findTourBySlug, TourDetailContent, TourImage } from './tour-content';

const DESTINATION_BRIEFS = [
  {
    slug: 'bulgaria',
    name: 'Bulgaria',
    theme: 'Monasteries, mountains and village life',
    introduction:
      'Explore Bulgaria through its monasteries, mountain villages and living traditions. Enjoy the calm of frescoed monastery courtyards, unhurried afternoons in the mountains, and long tables of food cooked the way it always has been.',
    guideSlugs: [
      'bulgaria-classic-women-only-tour-comparison',
      '10-unmissable-places-to-visit-on-your-bulgaria-trip',
      'the-complete-visitor-guide-to-rila-monastery',
    ],
  },
  {
    slug: 'kyrgyzstan',
    name: 'Kyrgyzstan',
    theme: 'Mountain lakes and nomadic traditions',
    introduction:
      'Yurt stays, mountain landscapes and time beside Song Kul Lake are part of Omaya’s Kyrgyzstan journeys. Settle into the stillness of the high summer pastures, evenings with the families who host you, and the long golden light over the lake.',
    guideSlugs: [
      'how-to-visit-song-kul-lake-in-kyrgyzstan',
      'women-only-kyrgyzstan-what-to-expect',
      'song-kul-yurt-stay-packing-guide',
      'best-time-to-visit-kyrgyzstan',
    ],
  },
  {
    slug: 'morocco',
    name: 'Morocco',
    theme: 'Blue cities, medinas and desert dunes',
    introduction:
      'Follow Morocco’s Blue Cities & Golden Dunes itinerary through its cities, mountains and Sahara landscapes. Enjoy mint tea in the blue lanes of Chefchaouen, the colour and noise of the medinas, and a night under more stars than you thought the sky held.',
    guideSlugs: ['morocco-casablanca-marrakech-route-guide', 'solo-group-tour-morocco'],
  },
  {
    slug: 'algeria',
    name: 'Algeria',
    theme: 'An expedition into the Tadrart Rouge',
    introduction:
      'Omaya’s Algeria journey focuses on the Tadrart Rouge: red dunes, sandstone formations and desert camping. Feel the deep silence of the Sahara, sandstone arches burning red at sunset, and nights spent sleeping out beneath the stars.',
    guideSlugs: [
      'tassili-najjer-national-park-algeria-guide',
      'how-to-choose-small-group-sahara-tour-algeria',
    ],
  },
  {
    slug: 'india',
    name: 'India',
    theme: 'Cities, cave temples, tiger forests and the Ganga',
    introduction:
      'India comes in two journeys with Omaya. One moves from the rush of Mumbai, with the lunchtime rhythm of its dabbawalas, to the cave temples of Ellora and Ajanta and the sal forests of Kanha, where the jeeps roll out at dawn in search of tigers. The other, for women only, crosses the north: the old lanes of Delhi, the pink walls of Jaipur, the Taj Mahal at Agra and the ghats of Varanasi, where the city wakes up slowly along the Ganga.',
    guideSlugs: ['dharavi-mumbai-guide'],
  },
  {
    slug: 'namibia',
    name: 'Namibia',
    theme: 'Canyon, red dunes, the Atlantic coast and the waterholes of Etosha',
    introduction:
      'Namibia is a country of very long roads and very few people, and the land does most of the talking. The Fish River Canyon drops away in folds of rock at your feet; at Sossusvlei the dunes turn from apricot to deep red as the sun climbs, and the dead camel thorn trees of Deadvlei stand on white clay where they have stood for centuries. Then the desert runs straight into the cold Atlantic at Swakopmund, the granite of Spitzkoppe glows at dusk, and in Etosha the animals come to the waterholes as the light goes. Omaya’s women-only journey begins across the border in Cape Town and follows that whole road north to Windhoek.',
    guideSlugs: ['cape-town-to-windhoek-namibia-guide', 'women-only-tour-namibia-what-to-expect'],
  },
] as const;

export const DESTINATION_CONTENT = DESTINATION_BRIEFS.map((brief) => {
  const tours = PUBLIC_TOURS.filter(
    (tour) => tour.destination.country.toLowerCase() === brief.slug,
  );
  if (!tours.length) throw new Error(`No tours for destination ${brief.slug}`);
  return {
    ...brief,
    tours,
    heroImage: tours[0].heroImage,
    guides: BLOG_POST_SUMMARIES.filter((post) =>
      (brief.guideSlugs as readonly string[]).includes(post.slug),
    ),
  };
});

/** One destination page: its copy, the tours it lists, its hero and its guides. */
export interface DestinationContent {
  slug: string;
  name: string;
  /** Short line under the page title and above the hub card's name; left out, neither shows. */
  theme?: string;
  introduction: string;
  /** Replaces the page's general "Choose your journey" line for this destination. */
  chooseCopy?: string;
  tours: readonly TourDetailContent[];
  heroImage: TourImage;
  guides: readonly BlogPostSummary[];
}

/**
 * Amelia's destination pages, in Bulgarian. Amelia's tours are its own records (looked up with the
 * `amelia` site id), so each destination names its tours rather than matching them by country.
 * A destination listed here also needs its `/destinations/<slug>/` path in Amelia's enabledRoutes.
 */
const AMELIA_DESTINATION_BRIEFS = [
  {
    slug: 'morocco',
    name: 'Мароко',
    introduction:
      'С Amelia можеш да опознаеш Мароко с две различни пътувания. Едното е 12-дневно и започва от Казабланка, преминава през сините улички на Шефшауен и медината на Фес и стига чак до пустинята Сахара и дюните на Ерг Шеби. Другото е по-кратко – 5 дни около Маракеш, с разходки из града, посещение на каменистата пустиня Агафай и време за Есауира на брега на Атлантическия океан.',
    chooseCopy:
      'Две програми, два различни маршрута и различна продължителност. Разгледай възможностите или ни пиши, ако се чудиш кое пътуване е по-подходящо за теб.',
    tourSlugs: ['morocco-tour', 'morocco-short-tour'],
    guideSlugs: ['maroko-za-zheni-pateshestvenichki'],
  },
] as const;

export const AMELIA_DESTINATION_CONTENT: readonly DestinationContent[] =
  AMELIA_DESTINATION_BRIEFS.map((brief) => {
    const tours = brief.tourSlugs.map((slug) => {
      const tour = findTourBySlug(slug, 'amelia');
      if (!tour) throw new Error(`Missing Amelia tour ${slug} for destination ${brief.slug}`);
      return tour;
    });
    return {
      ...brief,
      tours,
      heroImage: tours[0].heroImage,
      guides: blogPostSummariesForSite('amelia').filter((post) =>
        (brief.guideSlugs as readonly string[]).includes(post.slug),
      ),
    };
  });

export function destinationsForSite(siteId: SiteId): readonly DestinationContent[] {
  return siteId === 'amelia' ? AMELIA_DESTINATION_CONTENT : DESTINATION_CONTENT;
}
