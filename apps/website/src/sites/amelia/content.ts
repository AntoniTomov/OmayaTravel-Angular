import {
  HeroSlide,
  NavigationGroup,
  NavigationLink,
  NavigationSection,
} from '../../app/shared/content/homepage-content';
import {
  AMELIA_ARMENIA_CARD,
  AMELIA_ISTANBUL_CARD,
} from '../../app/shared/content/amelia-short-trips';
import { TourCardContent } from '../../app/shared/content/tour-cards';
import { SiteContent } from '../site.types';

const AMELIA_HERO_SLIDES: readonly HeroSlide[] = [
  {
    image: {
      key: 'amelia/home/hero-3.avif',
      alt: 'Пътуване за жени с Amelia Travel',
      width: 1920,
      height: 1080,
    },
    visualSrc: '/assets/images/amelia/home/hero-3.avif',
  },
  {
    image: {
      key: 'amelia/home/hero-4.avif',
      alt: 'Приключенско пътуване в малка група от жени',
      width: 1920,
      height: 1080,
    },
    visualSrc: '/assets/images/amelia/home/hero-4.avif',
  },
  {
    image: {
      key: 'amelia/home/hero-5.avif',
      alt: 'Жени пътешественички по света',
      width: 1920,
      height: 1080,
    },
    visualSrc: '/assets/images/amelia/home/hero-5.avif',
  },
];

const AMELIA_COMING_SOON_BADGE = 'Очаквайте скоро';

const AMELIA_DESTINATION_LINKS = [
  { label: 'Армения', target: '/tour-item/armenia-tour/' },
  {
    label: 'Грузия',
    target: '/not-yet-but-soon/',
    badge: AMELIA_COMING_SOON_BADGE,
    queryParams: { d: 'Грузия' },
  },
  { label: 'Индия', target: '/tour-item/india-tour/' },
  { label: 'Кипър', target: '/tour-item/cyprus-tour/' },
  { label: 'Киргистан', target: '/tour-item/kyrgyzstan-tour/' },
  { label: 'Мароко', target: '/destinations/morocco/' },
  { label: 'Мозамбик', target: '/tour-item/mozambique-tour/' },
  { label: 'Намибия', target: '/tour-item/namibia-tour/' },
  {
    label: 'Оман',
    target: '/not-yet-but-soon/',
    badge: AMELIA_COMING_SOON_BADGE,
    queryParams: { d: 'Оман' },
  },
  { label: 'Перу', target: '/tour-item/peru-tour/' },
  { label: 'Саудитска Арабия', target: '/tour-item/saudi-arabia-tour/' },
  { label: 'Турция', target: '/tour-item/istanbul-tour/' },
  { label: 'Узбекистан', target: '/tour-item/uzbekistan-tour/' },
  {
    label: 'Южна Корея',
    target: '/not-yet-but-soon/',
    badge: AMELIA_COMING_SOON_BADGE,
    queryParams: { d: 'Южна Корея' },
  },
  { label: 'Япония', target: '/tour-item/japan-tour/' },
] as const;

type AmeliaDestination = (typeof AMELIA_DESTINATION_LINKS)[number]['label'];

// The continent each country is listed under in the Дестинации menu. Keyed by the labels above, so
// a country added there does not compile until it is given a continent here.
const AMELIA_DESTINATION_CONTINENTS: Readonly<Record<AmeliaDestination, string>> = {
  Армения: 'Азия',
  Грузия: 'Азия',
  Индия: 'Азия',
  Кипър: 'Европа',
  Киргистан: 'Азия',
  Мароко: 'Африка',
  Мозамбик: 'Африка',
  Намибия: 'Африка',
  Оман: 'Азия',
  Перу: 'Южна Америка',
  'Саудитска Арабия': 'Азия',
  Турция: 'Европа',
  Узбекистан: 'Азия',
  'Южна Корея': 'Азия',
  Япония: 'Азия',
};

const AMELIA_DESTINATION_SECTIONS: readonly NavigationSection[] = [
  ...new Set(Object.values(AMELIA_DESTINATION_CONTINENTS)),
]
  .sort((a, b) => a.localeCompare(b, 'bg'))
  .map((continent) => ({
    label: continent,
    links: AMELIA_DESTINATION_LINKS.filter(
      (link) => AMELIA_DESTINATION_CONTINENTS[link.label] === continent,
    ),
  }));

const AMELIA_NAVIGATION_GROUPS: readonly NavigationGroup[] = [
  {
    label: 'Дестинации',
    links: AMELIA_DESTINATION_LINKS,
    sections: AMELIA_DESTINATION_SECTIONS,
  },
];

// Standalone links render after the Дестинации dropdown, so Кратки пътувания sits right after it.
const AMELIA_NAVIGATION_LINKS: readonly NavigationLink[] = [
  {
    label: 'Кратки пътувания',
    target: '/short-trips/',
  },
  {
    label: 'За нас',
    target: '/our-story/',
  },
  {
    label: 'Блог',
    target: '/blog-list/',
  },
  {
    label: 'Контакти',
    target: '/contact/',
  },
];

const AMELIA_FEATURED_TOURS: readonly TourCardContent[] = [
  {
    title: 'Мароко - сини градове и златни дюни',
    category: 'Women only',
    categoryLabel: '',
    destination: 'Мароко',
    excerpt:
      'Има един момент - някъде между сините улички на Шефшауен и кехлибарената тишина на Сахара - в който Мароко спира да бъде дестинация и започва да прилича на сън, който вече си сънувала. 12 дни от Атлантическия бряг до дюните на Сахара, в малка група само от жени.',
    image: '/assets/images/amelia/tours/morocco/morocco-card.webp',
    alt: 'Сините улички на Шефшауен в Мароко',
    price: 'EUR2180',
    duration: '12 дни / 11 нощувки',
    target: '/tour-item/morocco-tour/',
  },
  {
    title: 'Северна Индия отблизо',
    category: 'Women only',
    categoryLabel: '',
    destination: 'Индия',
    excerpt:
      'Индия не е страна, която можеш да побереш в няколко думи. Тя е шумна и тиха, цветна и семпла, хаотична и удивително подредена в собствения си ритъм. Понякога ще те накара да се усмихнеш, друг път ще те изненада, а на моменти просто ще ти се прииска да спреш и да гледаш.',
    image: '/assets/images/amelia/tours/india/india-card.webp',
    alt: 'Тадж Махал в Индия',
    price: 'EUR1690',
    duration: '14 дни / 13 нощувки',
    target: '/tour-item/india-tour/',
  },
  {
    title: 'Киргистан - юрти, коне и високи планини',
    category: 'Women only',
    categoryLabel: '',
    destination: 'Киргистан',
    excerpt:
      'Представи си, че се събуждаш в юрта на 3000 метра надморска височина, край тюркоазените води на Сон-Кул, свободни коне и безкрайни високопланински пасища.',
    image: '/assets/images/home-page/trips-carousel/Tour-feature-image-1.webp',
    alt: 'Планински пейзаж в Киргистан',
    price: 'EUR1420',
    duration: '10 дни / 9 нощувки',
    target: '/tour-item/kyrgyzstan-tour/',
  },
  {
    title: 'Саудитска Арабия: Древност и модерност',
    category: 'Women only',
    categoryLabel: '',
    destination: 'Саудитска Арабия',
    excerpt:
      'Страна на контрасти, където древни цивилизации и вековни традиции се срещат с футуристични градове. 9 дни от динамичния Рияд до древните пейзажи на АлУла, свещената Медина и старата Джеда.',
    image: '/assets/images/amelia/tours/saudi-arabia/saudi-arabia-card.webp',
    alt: 'Скална гробница в Хегра, АлУла, Саудитска Арабия',
    price: 'EUR2300',
    duration: '9 дни / 8 нощувки',
    target: '/tour-item/saudi-arabia-tour/',
  },
  {
    title: 'Намибия и Южна Африка: от Седерберг до Етоша',
    category: 'Women only',
    categoryLabel: '',
    destination: 'Намибия',
    excerpt:
      'От Кейптаун до Виндхук по суша – през ръждиво червените скали на Седерберг и по поречието на река Ориндж, покрай величествения каньон Фиш Ривър, червените дюни на Сосусвлей и атлантическото крайбрежие при Свакопмунд, чак до саваните на Етоша.',
    image: '/assets/images/women-tours/Namibia/Sossusvlei_dune-card.webp',
    alt: 'Червена дюна в Сосусвлей, Намибия',
    price: 'EUR3050',
    duration: '13 дни / 12 нощувки',
    target: '/tour-item/namibia-tour/',
  },
  AMELIA_ARMENIA_CARD,
  {
    title: 'Перу – по пътя на инките',
    category: 'Women only',
    categoryLabel: '',
    destination: 'Перу',
    excerpt:
      'Земята на инките – от Лима и Куско през Свещената долина до Мачу Пикчу и плаващите острови на езерото Титикака.',
    image: '/assets/images/amelia/tours/peru/peru-card.webp',
    alt: 'Лама пред Мачу Пикчу, Перу',
    price: 'EUR2100',
    duration: '9 дни / 8 нощувки',
    target: '/tour-item/peru-tour/',
  },
  {
    title: 'Мозамбик отблизо: от белите плажове на Базаруто до сърцето на Мапуто',
    category: 'Women only',
    categoryLabel: '',
    destination: 'Мозамбик',
    excerpt:
      'В следващите 9 дни ще пътуваме по южното крайбрежие на страната – от оживеното Мапуто до плажовете на Виланкулос и водите на архипелага Базаруто, с време за почивка, срещи с местната култура и приключения край океана.',
    image: '/assets/images/amelia/tours/mozambique/mozambique-card.webp',
    alt: 'Дау лодка с платно в спокойни води, Мозамбик',
    price: 'EUR1990',
    duration: '9 дни / 8 нощувки',
    target: '/tour-item/mozambique-tour/',
  },
  {
    title: 'Узбекистан – по Пътя на коприната',
    category: 'Women only',
    categoryLabel: '',
    destination: 'Узбекистан',
    excerpt:
      'Узбекистан е сърцето на Централна Азия и на древния Път на коприната. Ще видите тюркоазени куполи и мозайки, глинени крепости сред пустинята и базари, в които се търгува както преди стотици години.',
    image: '/assets/images/amelia/tours/uzbekistan/uzbekistan-card.webp',
    alt: 'Тюркоазени куполи в некропола Шахи Зинда, Самарканд, Узбекистан',
    price: 'EUR1050',
    duration: '10 дни / 9 нощувки',
    target: '/tour-item/uzbekistan-tour/',
  },
  {
    title: 'Япония – между неона и тишината',
    category: 'Women only',
    categoryLabel: '',
    destination: 'Япония',
    excerpt:
      'Има една Япония, която шепне: чайна с хартиени врати, храм сред дървета, пара над планински извор. И друга, която не млъква: светещи реклами, препълнени кръстовища, влакове, които тръгват точно навреме.',
    image: '/assets/images/amelia/tours/japan/japan-card.webp',
    alt: 'Червена пагода сред цъфнали вишни, Япония',
    price: 'ОЧАКВАЙТЕ СКОРО',
    duration: '9 дни / 8 нощувки',
    target: '/tour-item/japan-tour/',
  },
  AMELIA_ISTANBUL_CARD,
];

export const AMELIA_SITE_CONTENT: SiteContent = {
  hero: {
    title: 'Общност за жени пътешественички',
    subtitle:
      'Опознай света с вълнуващи пътувания в малки групи от жени с приключенски дух - точно като теб. Създадена от жени, за жени',
    slides: AMELIA_HERO_SLIDES,
  },
  travelMatchSection: {
    title: 'Защо да се присъединиш към нас?',
    subtitle: '',
    items: [
      {
        title: 'ТВОЯТА ОБЩНОСТ',
        description:
          'Пътуваме в малки групи (до 16 души) от жени пътешественички на твоята възраст (20-45г.;40-65г.). Защото знаем, че най-хубавите спомени се създават не само от местата, които посещаваш, но и от хората, с които ги споделяш.',
      },
      {
        title: 'ПОДКРЕПА ЗА ЖЕНИТЕ В ТУРИЗМА',
        description:
          'Приоритизираме работата с жени-гидове и местни професионалистки в дестинациите, в които работим. Така твоето пътуване помага да се създадат нови възможности за жени в общностите, които посещаваш.',
      },
      {
        title: 'БАЛАНСИРАНИ МАРШРУТИ',
        description:
          'Съчетаваме най-важните забележителности с по-малко известни места и активности, които ни дават по-задълбочен поглед върху история и културата на дестинацията. Отделяме достатъчно време, за да се потопиш в атмосферата, вместо просто да препускаш от точка на точка.',
      },
      {
        title: 'РАЗНООБРАЗНИ ДЕСТИНАЦИИ',
        description:
          'Ние те водим до най-вълнуващите кътчета на света. От екзотичните пазари на Северна Африка и древните градове на Азия, до дивите пейзажи на Южна Америка - нашите маршрути са създадени, за да ти покажат света в неговото пълно разнообразие.',
      },
    ],
  },
  missionSection: {
    title: 'Нашата мисия',
    copy: 'Нашата мисия е да създадем пространство, в което жените могат да пътуват свободно, смело и в подкрепяща общност. Вярваме, че женските приятелства, основани на общи интереси и разбирания за света, правят живота по-богат, по-смислен и по-вълнуващ.',
    cta: 'Запознай се с нас',
    image: {
      src: '/assets/images/amelia/our-story/our-mission.jpg',
      alt: 'Жени пътешественички, седнали заедно край морето',
      width: 1232,
      height: 816,
    },
  },
  navigationGroups: AMELIA_NAVIGATION_GROUPS,
  navigationLinks: AMELIA_NAVIGATION_LINKS,
  tripSearchDestinations: AMELIA_DESTINATION_LINKS,
  tripSearchMonths: [
    'Януари',
    'Февруари',
    'Март',
    'Април',
    'Май',
    'Юни',
    'Юли',
    'Август',
    'Септември',
    'Октомври',
    'Ноември',
    'Декември',
  ],
  featuredToursTitle: 'Популярни пътувания',
  featuredTours: AMELIA_FEATURED_TOURS,
  shuffleFeaturedTours: true,
  searchIndex: [
    {
      type: 'Tour',
      title: 'Северна Индия отблизо',
      excerpt:
        '14 дни в Ню Делхи, Джайпур, Агра и Варанаси - Тадж Махал, Чанд Баори, аарти на Ганг и блокпечат с жените от Багру.',
      canonicalPath: '/tour-item/india-tour/',
    },
    {
      type: 'Tour',
      title: 'Киргистан - юрти, коне и високи планини',
      excerpt:
        'Юрти край Сон-Кул, конни преходи, номадска култура, горещи извори и едни от най-впечатляващите пейзажи на Централна Азия.',
      canonicalPath: '/tour-item/kyrgyzstan-tour/',
    },
    {
      type: 'Tour',
      title: 'Мароко - сини градове и златни дюни',
      excerpt:
        '12 дни само за жени от София: Казабланка, Шефшауен, Фес, дюните на Ерг Шеби, Аит Бен Хаду и Маракеш.',
      canonicalPath: '/tour-item/morocco-tour/',
    },
    {
      type: 'Tour',
      title: 'Саудитска Арабия: Древност и модерност',
      excerpt:
        '9 дни в Рияд, АлУла, Медина и Джеда - Хегра, Края на света, Ал Балад и традиционна саудитска кухня в малка група.',
      canonicalPath: '/tour-item/saudi-arabia-tour/',
    },
    {
      type: 'Tour',
      title: 'Намибия и Южна Африка: от Седерберг до Етоша',
      excerpt:
        '13 дни от Кейптаун до Виндхук - Седерберг, каньонът Фиш Ривър, дюните на Сосусвлей и Дедвлей, Свакопмунд, Шпицкопе и сафари в Етоша.',
      canonicalPath: '/tour-item/namibia-tour/',
    },
    {
      type: 'Tour',
      title: 'Армения - манастири, вино и планински езера',
      excerpt:
        '6 дни в Ереван, Гарни и Гегард, Вайоц Дзор, езерото Севан и Дилижан - с работилница за лаваш и дегустация на вино.',
      canonicalPath: '/tour-item/armenia-tour/',
    },
    {
      type: 'Tour',
      title: 'Перу – по пътя на инките',
      excerpt:
        '9 дни в Лима, Куско, Свещената долина, Мачу Пикчу и езерото Титикака - с влак до Агуас Калиентес и писко вечер в Куско.',
      canonicalPath: '/tour-item/peru-tour/',
    },
    {
      type: 'Tour',
      title: 'Истанбул по женски: 8 март под светлините на Босфора',
      excerpt:
        '5 дни в Истанбул за 8 март - Султанахмет, „Света София“, „Топкапъ“ и Балат, с круиз и празнична вечеря на Босфора.',
      canonicalPath: '/tour-item/istanbul-tour/',
    },
    {
      type: 'Tour',
      title: 'Кипър за Великден: природа, вино и кипърска кухня',
      excerpt:
        '5 дни около Пафос за Великден - водопад, лодка до Синята лагуна, местни вина, урок по кипърска кухня, село Катикас и Неа Пафос.',
      canonicalPath: '/tour-item/cyprus-tour/',
    },
    {
      type: 'Tour',
      title: 'Мозамбик отблизо: от белите плажове на Базаруто до сърцето на Мапуто',
      excerpt:
        '9 дни по крайбрежието на Мозамбик - Мапуто, Шай-Шай, Виланкулос, дау лодка до остров Магаруке, плаж Бара и Тофо.',
      canonicalPath: '/tour-item/mozambique-tour/',
    },
    {
      type: 'Tour',
      title: 'Узбекистан – по Пътя на коприната',
      excerpt:
        '10 дни по Пътя на коприната - Ташкент, Хива, Аяз Кала и Топрак Кала, Бухара, лагер от юрти край езерото Айдаркул и Самарканд.',
      canonicalPath: '/tour-item/uzbekistan-tour/',
    },
    {
      type: 'Tour',
      title: 'Япония – между неона и тишината',
      excerpt:
        '9 дни в Япония - Токио, планината Фуджи и езерото Кавагучико, Хаконе, Киото, Нара и Осака, с чаена церемония в кимоно.',
      canonicalPath: '/tour-item/japan-tour/',
    },
    {
      type: 'Article',
      title: 'Мароко за жени пътешественички: безопасност, облекло и какво да очакваш',
      excerpt:
        'Практичен пътеводител за жени, които планират пътуване до Мароко: безопасност, облекло, сезони, местни обичаи и пътуване в малка женска група.',
      canonicalPath: '/maroko-za-zheni-pateshestvenichki/',
    },
    {
      type: 'Article',
      title: 'Езерото Сонг-Кул: мястото, което ще те накара да се почувстваш свободен',
      excerpt:
        'Практичен гид за езерото Сонг-Кул в Киргизстан: кога да пътуваш, как да стигнеш, къде да спиш и какво да очакваш от живота на 3016 метра надморска височина.',
      canonicalPath: '/ezeroto-song-kul-kirgistan/',
    },
    {
      type: 'Article',
      title: 'Индия отблизо: между хаоса, цветовете и тишината',
      excerpt:
        'Впечатления от Северна Индия – контрастите между шумните улици и тихите дворове, цветовете, храната и малките моменти, които остават след едно пътуване дотам.',
      canonicalPath: '/india-otblizo/',
    },
    {
      type: 'Article',
      title: 'Саудитска Арабия за жени: какво да знаеш, преди да тръгнеш',
      excerpt:
        'Виза (eVisa), абая, облекло, алкохол, снимане и пътуване без мъж: практичен наръчник за жени, които планират Саудитска Арабия.',
      canonicalPath: '/sauditska-arabiya-za-zheni/',
    },
    {
      type: 'Article',
      title: 'Как да избереш туроператор за Индия: 10 въпроса',
      excerpt:
        'Избираш туроператор за Индия? Ето 10 въпроса, които да зададеш, преди да се запишеш: група, гид, какво е включено, виза, полет, темпо и анулация.',
      canonicalPath: '/turoperator-indiya-kak-da-izberesh/',
    },
    {
      type: 'Article',
      title: 'Пътуване до Намибия: какво да знаеш, преди да тръгнеш',
      excerpt:
        'Пътуване до Намибия: нужна ли е виза, кога да отидеш, с какви пари да пътуваш, какво да вземеш за пустинята и как изглежда сафарито в Етоша.',
      canonicalPath: '/patuvane-do-namibiya/',
    },
    {
      type: 'Article',
      title: 'Армения: кратко пътуване, което остава за цял живот',
      excerpt: 'Армения е страна на древни манастири, планини, вино и топло гостоприемство.',
      canonicalPath: '/armeniya-kratko-patuvane/',
    },
    {
      type: 'Tour',
      title: 'Algeria Desert Expedition (Tadrart Rouge)',
      excerpt: 'Пустинна експедиция сред червените дюни и скалното изкуство на Тадрарт Руж.',
      canonicalPath: '/tour-item/algeria-desert-expedition-tadrart-rouge/',
    },
    {
      type: 'Page',
      title: 'За нас',
      excerpt:
        'Неси и Весислава, мисията на Amelia Travel и общността от жени, която градим около смислените пътувания в малки групи.',
      canonicalPath: '/our-story/',
    },
    {
      type: 'Page',
      title: 'Свържете се с нас',
      excerpt: 'Свържете се с Amelia за следващото си пътуване.',
      canonicalPath: '/contact/',
    },
  ],
  enabledRoutes: [
    '/',
    '/search/',
    '/our-story/',
    '/contact/',
    '/blog-list/',
    '/maroko-za-zheni-pateshestvenichki/',
    '/ezeroto-song-kul-kirgistan/',
    '/india-otblizo/',
    '/sauditska-arabiya-za-zheni/',
    '/turoperator-indiya-kak-da-izberesh/',
    '/patuvane-do-namibiya/',
    '/armeniya-kratko-patuvane/',
    '/not-yet-but-soon/',
    '/destinations/',
    '/destinations/morocco/',
    '/short-trips/',
    '/tour-item/algeria-desert-expedition-tadrart-rouge/',
    '/tour-item/armenia-tour/',
    '/tour-item/cyprus-tour/',
    '/tour-item/india-tour/',
    '/tour-item/istanbul-tour/',
    '/tour-item/japan-tour/',
    '/tour-item/kyrgyzstan-tour/',
    '/tour-item/morocco-short-tour/',
    '/tour-item/morocco-tour/',
    '/tour-item/mozambique-tour/',
    '/tour-item/namibia-tour/',
    '/tour-item/peru-tour/',
    '/tour-item/saudi-arabia-tour/',
    '/tour-item/uzbekistan-tour/',
    '/cookie-policy/',
    '/privacy-policy/',
    '/termsconditions/',
    '/standarten-formulyar/',
    '/omaya-travel-license/',
    '/404/',
  ],
  pageSeo: [
    {
      canonicalPath: '/destinations/',
      title: 'Дестинации',
      description:
        'Дестинациите на Amelia Travel - пътувания в малки групи само за жени, с планирани дати през цялата година.',
    },
    {
      canonicalPath: '/destinations/morocco/',
      title: 'Пътувания до Мароко само за жени',
      description:
        'Две пътувания до Мароко в малка група само за жени: 12 дни от Казабланка през Шефшауен, Фес и дюните на Сахара до Маракеш и 5 дни в Маракеш, Агафай и Есауира.',
    },
    {
      canonicalPath: '/short-trips/',
      title: 'Кратки пътувания',
      description:
        'Кратки пътувания за жени в малки групи с Amelia Travel - няколко дни далеч от ежедневието, с внимателно подбрани маршрути и преживявания.',
    },
    {
      canonicalPath: '/our-story/',
      title: 'За нас',
      description:
        'Запознай се с Неси и Весислава и с мисията на Amelia Travel - подкрепяща общност за жени, които пътуват свободно, смело и в малки групи по света.',
    },
    {
      canonicalPath: '/contact/',
      title: 'Свържете се с нас',
      description:
        'Свържете се с Amelia Travel, за да планираме следващото ти пътуване в малка група от жени с приключенски дух.',
    },
    {
      // TODO_AMELIA_ALGERIA: page body is still the Omaya English tour content. This override
      // keeps Omaya branding out of Amelia's title/description until the Bulgarian copy lands.
      canonicalPath: '/tour-item/algeria-desert-expedition-tadrart-rouge/',
      title: 'Алжир - пустинна експедиция в Тадрарт Руж',
      description:
        '8-дневна пустинна експедиция в Тасили н’Аджер и Тадрарт Руж - неолитно скално изкуство, червени дюни и лагери под звездите.',
    },
    {
      canonicalPath: '/blog-list/',
      title: 'Блог',
      description:
        'Истории, практични съвети и пътеводители за жени, които пътуват в малки групи с Amelia Travel.',
    },
  ],
};
