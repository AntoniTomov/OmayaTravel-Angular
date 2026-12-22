import {
  HOMEPAGE_HERO,
  PUBLIC_NAVIGATION_GROUPS,
  PUBLIC_NAVIGATION_LINKS,
  SITE_SEARCH_INDEX,
  TRIP_SEARCH_DESTINATIONS,
  TRIP_SEARCH_MONTHS,
} from '../../app/shared/content/homepage-content';
import { TOUR_CARDS } from '../../app/shared/content/tour-cards';
import { SiteContent } from '../site.types';

const OMAYA_FEATURED_TOUR_TARGETS = [
  '/tour-item/kyrgyzstan-tour/',
  '/tour-item/bulgaria-beyond-the-ordinary/',
  '/tour-item/morocco-tour/',
  '/tour-item/algeria-desert-expedition-tadrart-rouge/',
  '/tour-item/india-mumbai-ajanta-ellora-kanha-tour/',
] as const;

export const OMAYA_SITE_CONTENT: SiteContent = {
  hero: HOMEPAGE_HERO,
  navigationGroups: PUBLIC_NAVIGATION_GROUPS,
  navigationLinks: PUBLIC_NAVIGATION_LINKS,
  tripSearchDestinations: TRIP_SEARCH_DESTINATIONS,
  tripSearchMonths: TRIP_SEARCH_MONTHS,
  featuredTours: OMAYA_FEATURED_TOUR_TARGETS.map((target) => {
    const tour = TOUR_CARDS.find((card) => card.target === target);

    if (!tour) {
      throw new Error(`Missing Omaya featured tour content for ${target}`);
    }

    return tour;
  }),
  searchIndex: SITE_SEARCH_INDEX,
  enabledRoutes: ['*'],
  // Amelia-only Bulgarian articles/pages must stay off Omaya and out of its sitemap.
  // Routes in the shared table that only Amelia publishes.
  excludedRoutes: [
    '/maroko-za-zheni-pateshestvenichki/',
    '/ezeroto-song-kul-kirgistan/',
    '/india-otblizo/',
    '/sauditska-arabiya-za-zheni/',
    '/turoperator-indiya-kak-da-izberesh/',
    '/patuvane-do-namibiya/',
    '/armeniya-kratko-patuvane/',
    '/standarten-formulyar/',
    '/short-trips/',
    '/tour-item/india-tour/',
    '/tour-item/saudi-arabia-tour/',
    '/tour-item/namibia-tour/',
    '/tour-item/armenia-tour/',
    '/tour-item/peru-tour/',
    '/tour-item/istanbul-tour/',
    '/tour-item/morocco-short-tour/',
    '/tour-item/cyprus-tour/',
    '/tour-item/mozambique-tour/',
    '/tour-item/uzbekistan-tour/',
    '/tour-item/japan-tour/',
  ],
  pageSeo: [
    {
      canonicalPath: '/contact/',
      title: 'Contact Us',
      description: 'Get in touch with Omaya Travel to discuss your next small-group journey.',
    },
  ],
};
