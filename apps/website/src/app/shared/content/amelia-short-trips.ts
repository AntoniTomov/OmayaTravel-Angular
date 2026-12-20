import { TourCardContent } from './tour-cards';

// Shared with the home page's featured tours, so both show the same cards.
export const AMELIA_ISTANBUL_CARD: TourCardContent = {
  title: 'Истанбул по женски: 8 март под светлините на Босфора',
  category: 'Women only',
  categoryLabel: '',
  destination: 'Турция',
  excerpt:
    'Празникът на 8 март в Истанбул – сутрини със забележителностите на Стария град, следобеди за хамам, фотосесия или турско кафе и празнична вечер на круиз по Босфора.',
  image: '/assets/images/amelia/tours/istanbul/istanbul-card.webp',
  alt: 'Жена в развята рокля на покрив с гледка към Босфора, Истанбул',
  price: 'EUR585',
  duration: '5 дни / 4 нощувки',
  target: '/tour-item/istanbul-tour/',
};

export const AMELIA_ARMENIA_CARD: TourCardContent = {
  title: 'Армения - манастири, вино и планински езера',
  category: 'Women only',
  categoryLabel: '',
  destination: 'Армения',
  excerpt:
    'Древни манастири, вулканични скали и едни от най-старите винени традиции в света - от Ереван през червените скали на Вайоц Дзор до езерото Севан и зеления Дилижан.',
  image: '/assets/images/amelia/tours/armenia/armenia-card.webp',
  alt: 'Каменна пътека към манастира Севанаванк, Армения',
  price: 'EUR850',
  duration: '6 дни / 5 нощувки',
  target: '/tour-item/armenia-tour/',
};

// The tours Amelia lists under "Кратки пътувания" (/short-trips/). Only the tours named here
// appear, in this order. Kept in its own file so both the Amelia site content and the listing
// page can use it without the listing pulling in the whole site config.
export const AMELIA_SHORT_TRIP_CARDS: readonly TourCardContent[] = [
  {
    title: 'Пет дни в ритъма на Мароко',
    category: 'Women only',
    // Empty, like Amelia's other cards: every Amelia trip is women-only, so the photo carries no label.
    categoryLabel: '',
    destination: 'Мароко',
    // The opening of the tour page's introduction, word for word, up to the Agafay sentence:
    // change both together.
    excerpt:
      'Пет дни, три съвсем различни лица на Мароко. Започваме в Маракеш – с мозайките на Бен Юсеф, скритите градини на медината и традиционен хамам по желание. После се отправяме към каменистата пустиня Агафай, където ще готвим заедно, ще посрещнем залеза сред хълмовете и ще завършим деня под звездното небе.',
    image: '/assets/images/amelia/tours/morocco-short/morocco-short-card.webp',
    alt: 'Жена с бял шал гледа над глинените къщи на мароканско селище',
    price: 'EUR1030',
    duration: '5 дни / 4 нощувки',
    target: '/tour-item/morocco-short-tour/',
  },
  AMELIA_ISTANBUL_CARD,
  {
    title: 'Кипър за Великден: природа, вино и кипърска кухня',
    category: 'Women only',
    categoryLabel: '',
    destination: 'Кипър',
    excerpt:
      'Великден в западен Кипър – лодка до Синята лагуна, местни вина, урок по кипърска кухня, традиционно село и античните руини на Неа Пафос.',
    image: '/assets/images/amelia/tours/cyprus/cyprus-card.webp',
    alt: 'Лодка в тюркоазените води край бреговете на Кипър',
    price: 'EUR1195',
    duration: '5 дни / 4 нощувки',
    target: '/tour-item/cyprus-tour/',
  },
  AMELIA_ARMENIA_CARD,
];
