import { TourCardContent } from './tour-cards';

// The tours Amelia lists under "Кратки пътувания" (/short-trips/). Only the tours named here
// appear, in this order. Kept in its own file so both the Amelia site content and the listing
// page can use it without the listing pulling in the whole site config.
export const AMELIA_SHORT_TRIP_CARDS: readonly TourCardContent[] = [
  {
    title: 'Кратко бягство в Мароко',
    category: 'Women only',
    // Empty, like Amelia's other cards: every Amelia trip is women-only, so the photo carries no label.
    categoryLabel: '',
    destination: 'Мароко',
    excerpt:
      'Маракеш, пустинята Агафай и Есауира на атлантическото крайбрежие – пет дни с хамам, нощ под звездите в пустинен лагер и обяд в Amal Women’s Training Center, социално предприятие, което подкрепя жени в Мароко.',
    image: '/assets/images/amelia/tours/morocco-short/morocco-short-card.webp',
    alt: 'Жена с бял шал гледа над глинените къщи на мароканско селище',
    price: 'EUR1150',
    duration: '5 дни / 4 нощувки',
    target: '/tour-item/morocco-short-tour/',
  },
];
