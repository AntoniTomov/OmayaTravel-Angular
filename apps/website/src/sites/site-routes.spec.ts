import { blogPostsForSite, findBlogPostBySlug } from '../app/shared/content/blog-content';
import { findTourBySlug, tourDepartureDate } from '../app/shared/content/tour-content';
import { AMELIA_SITE_CONFIG } from './amelia/site.config';
import { OMAYA_SITE_CONFIG } from './omaya/site.config';
import { isSiteRouteEnabled, normalizeSiteRoutePath } from './site-routes';

describe('site route access', () => {
  it('normalizes public route paths before checking site access', () => {
    expect(normalizeSiteRoutePath('contact')).toBe('/contact/');
    expect(normalizeSiteRoutePath('/contact?source=footer')).toBe('/contact/');
    expect(normalizeSiteRoutePath('/tour-item/women-only-tour-kyrgyzstan')).toBe(
      '/tour-item/women-only-tour-kyrgyzstan/',
    );
  });

  it('keeps all existing routes available for Omaya', () => {
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/your-dmc-partner-in-bulgaria/')).toBe(true);
  });

  it('allows Amelia routes explicitly and blocks Omaya-only routes', () => {
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/contact/')).toBe(true);
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/kyrgyzstan-tour/')).toBe(true);
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/morocco-tour/')).toBe(true);
    expect(
      isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/algeria-desert-expedition-tadrart-rouge/'),
    ).toBe(true);
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/your-dmc-partner-in-bulgaria/')).toBe(false);
  });

  it('serves the Amelia-only Morocco article on Amelia and keeps it off Omaya', () => {
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/maroko-za-zheni-pateshestvenichki/')).toBe(
      true,
    );
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/maroko-za-zheni-pateshestvenichki/')).toBe(
      false,
    );
  });

  it('lets excluded routes override the Omaya wildcard', () => {
    expect(OMAYA_SITE_CONFIG.content.enabledRoutes).toContain('*');
    expect(OMAYA_SITE_CONFIG.content.excludedRoutes).toContain(
      '/maroko-za-zheni-pateshestvenichki/',
    );
  });
});

describe('Amelia tour content', () => {
  it('returns Bulgarian Amelia content for the shared Morocco slug', () => {
    const ameliaTour = findTourBySlug('morocco-tour', 'amelia');
    const omayaTour = findTourBySlug('morocco-tour', 'omaya');

    expect(ameliaTour?.title).toBe('Мароко - сини градове и златни дюни');
    expect(ameliaTour?.destination.startLocation).toBe('Маракеш');
    expect(ameliaTour?.duration).toEqual({ days: 12, nights: 11 });
    expect(ameliaTour?.departures).toEqual([
      { date: '2027-04-21', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-05-26', ageGroupLabel: 'Група 40-65 г.' },
    ]);
    expect(ameliaTour?.price).toEqual({ amount: 2180, currency: 'EUR', unit: 'човек' });
    expect(ameliaTour?.itinerary).toHaveLength(12);
    expect(ameliaTour?.seo.title).toContain('Amelia Travel');

    expect(omayaTour?.title).toBe('Morocco – Blue Cities & Golden Dunes');
    expect(omayaTour?.seo.title).toContain('Omaya Travel');
  });

  it('serves the Amelia Saudi Arabia tour on Amelia only', () => {
    const tour = findTourBySlug('saudi-arabia-tour', 'amelia');

    expect(tour?.title).toBe('Саудитска Арабия: Древност и модерност');
    expect(tour?.duration).toEqual({ days: 9, nights: 8 });
    expect(tour?.price).toEqual({ amount: 2300, currency: 'EUR', unit: 'човек' });
    expect(tour?.departures).toEqual([
      { date: '2027-01-29', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-11-05', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-11-19', ageGroupLabel: 'Група 40-65 г.' },
    ]);
    expect(tour?.itinerary).toHaveLength(9);
    expect(findTourBySlug('saudi-arabia-tour', 'omaya')).toBeUndefined();
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/saudi-arabia-tour/')).toBe(true);
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/tour-item/saudi-arabia-tour/')).toBe(false);
  });

  it('serves the Amelia Namibia tour on Amelia only', () => {
    const tour = findTourBySlug('namibia-tour', 'amelia');

    expect(tour?.title).toBe('Намибия и Южна Африка: от Седерберг до Етоша');
    expect(tour?.duration).toEqual({ days: 13, nights: 12 });
    expect(tour?.price).toEqual({ amount: 3050, currency: 'EUR', unit: 'човек' });
    expect(tour?.departures).toEqual([
      { date: '2027-05-01', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-05-15', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-10-16', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-11-24', ageGroupLabel: 'Група 40-65 г.' },
    ]);
    expect(tour?.itinerary).toHaveLength(13);
    expect(findTourBySlug('namibia-tour', 'omaya')).toBeUndefined();
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/namibia-tour/')).toBe(true);
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/tour-item/namibia-tour/')).toBe(false);
  });

  it('serves the Amelia Armenia tour on Amelia only', () => {
    const tour = findTourBySlug('armenia-tour', 'amelia');

    expect(tour?.title).toBe('Армения - манастири, вино и планински езера');
    expect(tour?.duration).toEqual({ days: 6, nights: 5 });
    expect(tour?.price).toEqual({ amount: 850, currency: 'EUR', unit: 'човек' });
    expect(tour?.groupSize).toEqual({ min: 7, max: 16 });
    expect(tour?.departures).toEqual([
      { date: '2027-04-17', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-05-22', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-09-04', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-09-11', ageGroupLabel: 'Група 40-65 г.' },
    ]);
    expect(tour?.itinerary).toHaveLength(6);
    expect(tour?.faq?.items).toHaveLength(8);
    expect(findTourBySlug('armenia-tour', 'omaya')).toBeUndefined();
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/armenia-tour/')).toBe(true);
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/tour-item/armenia-tour/')).toBe(false);
  });

  it('serves the Amelia Peru tour on Amelia only', () => {
    const tour = findTourBySlug('peru-tour', 'amelia');

    expect(tour?.title).toBe('Перу – по пътя на инките');
    expect(tour?.duration).toEqual({ days: 9, nights: 8 });
    expect(tour?.price).toEqual({ amount: 2100, currency: 'EUR', unit: 'човек' });
    expect(tour?.groupSize).toEqual({ min: 8, max: 16 });
    expect(tour?.departures).toEqual([
      { date: '2027-09-21', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-10-05', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2028-04-08', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2028-04-22', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2028-10-07', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2028-10-21', ageGroupLabel: 'Група 40-65 г.' },
    ]);
    // 2027 departures carry the headline price, 2028 ones a higher one of their own.
    for (const departure of tour?.departures ?? []) {
      const date = tourDepartureDate(departure);

      expect(tour?.departureNotes?.[date]).toBe(date.startsWith('2027') ? 'EUR2100' : 'EUR2300');
    }
    expect(tour?.itinerary).toHaveLength(9);
    expect(findTourBySlug('peru-tour', 'omaya')).toBeUndefined();
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/peru-tour/')).toBe(true);
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/tour-item/peru-tour/')).toBe(false);
  });

  it('serves the Amelia Istanbul tour on Amelia only', () => {
    const tour = findTourBySlug('istanbul-tour', 'amelia');

    expect(tour?.title).toBe('Истанбул по женски: 8 март под светлините на Босфора');
    expect(tour?.duration).toEqual({ days: 5, nights: 4 });
    expect(tour?.price).toEqual({ amount: 585, currency: 'EUR', unit: 'човек' });
    expect(tour?.groupSize).toEqual({ min: 10, max: 16 });
    expect(tour?.departures).toEqual(['2027-03-05']);
    expect(tour?.itinerary).toHaveLength(5);
    // Breakfast after every night; the 8 March dinner and cruise is the one other meal.
    expect(tour?.itinerary.map((day) => day.meals)).toEqual([
      [],
      ['закуска'],
      ['закуска'],
      ['закуска', 'вечеря'],
      ['закуска'],
    ]);
    expect(tour?.highlights).toHaveLength(5);
    expect(findTourBySlug('istanbul-tour', 'omaya')).toBeUndefined();
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/istanbul-tour/')).toBe(true);
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/tour-item/istanbul-tour/')).toBe(false);
  });

  it('serves the Amelia Cyprus Easter tour on Amelia only', () => {
    const tour = findTourBySlug('cyprus-tour', 'amelia');

    expect(tour?.title).toBe('Кипър за Великден: природа, вино и кипърска кухня');
    expect(tour?.duration).toEqual({ days: 5, nights: 4 });
    expect(tour?.price).toEqual({ amount: 1195, currency: 'EUR', unit: 'човек' });
    expect(tour?.groupSize).toEqual({ min: 8, max: 9 });
    expect(tour?.departures).toEqual(['2027-05-02']);
    expect(tour?.itinerary).toHaveLength(5);
    expect(tour?.highlights).toHaveLength(4);
    expect(tour?.notIncluded).toContain('Доплащане за единична стая - 200 EUR');
    expect(tour?.faq?.items).toHaveLength(20);
    // The FAQ says medical insurance is included, so the inclusions must say so too.
    expect(tour?.included).toContain('Туристическа медицинска застраховка');
    expect(findTourBySlug('cyprus-tour', 'omaya')).toBeUndefined();
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/cyprus-tour/')).toBe(true);
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/tour-item/cyprus-tour/')).toBe(false);
  });

  it('serves the Amelia Mozambique tour on Amelia only', () => {
    const tour = findTourBySlug('mozambique-tour', 'amelia');

    expect(tour?.title).toBe(
      'Мозамбик отблизо: от белите плажове на Базаруто до сърцето на Мапуто',
    );
    expect(tour?.duration).toEqual({ days: 9, nights: 8 });
    expect(tour?.price).toEqual({ amount: 1990, currency: 'EUR', unit: 'човек' });
    expect(tour?.groupSize).toEqual({ min: 10, max: 16 });
    expect(tour?.departures).toEqual([
      { date: '2027-05-03', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-06-09', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-10-03', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2027-11-10', ageGroupLabel: 'Група 40-65 г.' },
    ]);
    expect(tour?.itinerary).toHaveLength(9);
    expect(tour?.highlights).toHaveLength(5);
    expect(tour?.notIncluded).toContain(
      'Доплащане за единична стая - 300 EUR (до 4 единични стаи в група)',
    );
    expect(tour?.faq?.items).toHaveLength(19);
    // The FAQ says medical insurance is included, so the inclusions must say so too.
    expect(tour?.included).toContain('Медицинска застраховка');
    expect(findTourBySlug('mozambique-tour', 'omaya')).toBeUndefined();
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/mozambique-tour/')).toBe(true);
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/tour-item/mozambique-tour/')).toBe(false);
  });

  it('serves the Amelia Uzbekistan tour on Amelia only', () => {
    const tour = findTourBySlug('uzbekistan-tour', 'amelia');

    expect(tour?.title).toBe('Узбекистан – по Пътя на коприната');
    expect(tour?.duration).toEqual({ days: 10, nights: 9 });
    expect(tour?.price).toEqual({ amount: 1050, currency: 'EUR', unit: 'човек' });
    expect(tour?.departures).toEqual([
      { date: '2027-05-01', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-10-08', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2028-05-06', ageGroupLabel: 'Група 40-65 г.' },
    ]);
    expect(tour?.placesLeft).toEqual({ '2027-05-01': '8+', '2027-10-08': 10, '2028-05-06': 12 });
    expect(tour?.itinerary).toHaveLength(10);
    expect(tour?.highlights).toHaveLength(5);
    expect(tour?.gallery).toHaveLength(12);
    // The yurt camp night is the one day with lunch and dinner included.
    expect(tour?.itinerary.map((day) => day.meals)).toEqual([
      [],
      ['закуска'],
      ['закуска'],
      ['закуска'],
      ['закуска'],
      ['закуска', 'обяд', 'вечеря'],
      ['закуска'],
      ['закуска'],
      ['закуска'],
      ['закуска'],
    ]);
    expect(tour?.notIncluded).toContain('Доплащане за единична стая - 350 EUR');
    expect(tour?.faq?.items).toHaveLength(19);
    // The FAQ says medical insurance is included and the programme is of medium effort, so the
    // inclusions and the fitness level must say so too.
    expect(tour?.included).toContain('Стандартна медицинска застраховка');
    expect(tour?.fitnessLevel).toBe('Moderate');
    expect(findTourBySlug('uzbekistan-tour', 'omaya')).toBeUndefined();
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/uzbekistan-tour/')).toBe(true);
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/tour-item/uzbekistan-tour/')).toBe(false);
  });

  it('serves the Amelia Japan tour on Amelia only, with its price and dated age groups', () => {
    const tour = findTourBySlug('japan-tour', 'amelia');

    expect(tour?.title).toBe('Япония – между неона и тишината');
    expect(tour?.duration).toEqual({ days: 9, nights: 8 });
    expect(tour?.price).toEqual({ amount: 1840, currency: 'EUR', unit: 'човек' });
    expect(tour?.departures).toEqual([
      { date: '2027-10-09', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2027-10-23', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2028-03-12', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2028-03-26', ageGroupLabel: 'Група 20-45 г.' },
      { date: '2028-10-08', ageGroupLabel: 'Група 40-65 г.' },
      { date: '2028-10-22', ageGroupLabel: 'Група 20-45 г.' },
    ]);
    expect(tour?.itinerary.map((day) => day.day)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    expect(tour?.highlights).toHaveLength(5);
    expect(tour?.gallery).toHaveLength(10);
    expect(
      AMELIA_SITE_CONFIG.content.featuredTours.find(
        (card) => card.target === '/tour-item/japan-tour/',
      )?.price,
    ).toBe('EUR1840');
    expect(findTourBySlug('japan-tour', 'omaya')).toBeUndefined();
    expect(isSiteRouteEnabled(AMELIA_SITE_CONFIG, '/tour-item/japan-tour/')).toBe(true);
    expect(isSiteRouteEnabled(OMAYA_SITE_CONFIG, '/tour-item/japan-tour/')).toBe(false);
  });

  it('gives the Amelia Morocco short tour the 12-day tour questions that fit it', () => {
    const tour = findTourBySlug('morocco-short-tour', 'amelia');

    // Fifteen picked from the 12-day tour by question text, so a renamed question there drops out
    // here, plus this trip's own Ramadan, age and flight questions.
    expect(tour?.faq?.items).toHaveLength(18);
    expect(tour?.faq?.items.map((item) => item.question).slice(0, 6)).toEqual([
      'Какво означава да пътуваме до Мароко по време на Рамадан?',
      'Какво прави това пътуване „само за жени“ и кой ще води групата?',
      'Мога ли да доведа сина си, партньора си или мъж от семейството?',
      'Подходящо ли е за жени, които пътуват сами?',
      'На каква възраст са жените в групата?',
      'Как се организират полетите?',
    ]);
    expect(tour?.faq?.heading).toBe(findTourBySlug('morocco-tour', 'amelia')?.faq?.heading);
  });

  it('never mentions Omaya in Amelia tour copy or assets', () => {
    for (const slug of [
      'morocco-tour',
      'kyrgyzstan-tour',
      'saudi-arabia-tour',
      'namibia-tour',
      'armenia-tour',
      'peru-tour',
      'istanbul-tour',
      'morocco-short-tour',
      'cyprus-tour',
      'mozambique-tour',
      'uzbekistan-tour',
      'japan-tour',
    ]) {
      const tour = findTourBySlug(slug, 'amelia');

      expect(JSON.stringify(tour)).not.toContain('Omaya');
      expect(JSON.stringify(tour)).not.toContain('omayatravel.com');
    }
  });

  it('serves Amelia blog posts separately from Omaya blog posts', () => {
    // Newest first by publish date.
    expect(blogPostsForSite('amelia').map((post) => post.slug)).toEqual([
      'armeniya-kratko-patuvane',
      'turoperator-indiya-kak-da-izberesh',
      'sauditska-arabiya-za-zheni',
      'patuvane-do-namibiya',
      'ezeroto-song-kul-kirgistan',
      'india-otblizo',
      'maroko-za-zheni-pateshestvenichki',
    ]);
    expect(blogPostsForSite('omaya').map((post) => post.slug)).not.toContain(
      'maroko-za-zheni-pateshestvenichki',
    );
    expect(findBlogPostBySlug('maroko-za-zheni-pateshestvenichki', 'omaya')).toBeUndefined();
    expect(findBlogPostBySlug('maroko-za-zheni-pateshestvenichki', 'amelia')?.title).toContain(
      'Мароко',
    );
  });
});
