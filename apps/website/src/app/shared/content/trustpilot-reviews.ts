export const TRUSTPILOT_PROFILE_URL = 'https://www.trustpilot.com/review/omayatravel.com';

export interface TrustpilotReview {
  /** Lower-case destination slug, matching `DESTINATION_CONTENT[].slug`. */
  readonly destination: string;
  /** Label shown above the review, e.g. "Kyrgyzstan · July 2026". */
  readonly trip: string;
  readonly rating: 1 | 2 | 3 | 4 | 5;
  readonly title: string;
  readonly text: string;
  readonly author: string;
}

// Copied verbatim from the Trustpilot profile — do not edit the reviewers' words.
// Within a destination, newest trip first.
export const TRUSTPILOT_REVIEWS: readonly TrustpilotReview[] = [
  {
    destination: 'algeria',
    trip: 'Algeria · November 2026',
    rating: 5,
    title: 'We travelled to Algeria with Omaya…',
    text: 'We travelled to Algeria with Omaya Travel in November 2026 and really enjoyed the trip. The scenery was incredible, and we liked exploring the historic sites and in the desert. It’s worth mentioning that this is adventure travel in the desert, so it’s not for everyone. Conditions can be basic, and you should be prepared and know what to expect before booking. But if you’re comfortable with this type of travel, it’s a great way to discover a very different side of Algeria. Our local guide could have spoken better English, which sometimes made communication difficult, but the whole team was very caring and attentive. We always felt well looked after. The organisation was excellent. Omaya Travel handled our visas and flights, and everything was arranged for us from start to finish.',
    author: 'Anna',
  },
  {
    destination: 'india',
    trip: 'India · October 2026',
    rating: 4,
    title: 'I had such a wonderful time travelling…',
    text: "I had such a wonderful time travelling with Omaya Travel in India! It was an unforgettable experience and honestly, so much more than I expected.India is such a vibrant, diverse and fascinating country, and I loved being able to experience so many different sides of it. We got to see and do so much, from incredible cultural experiences to beautiful moments with local communities, and I really liked that we explored different parts of the country without feeling rushed. And of course, the friendships made along the way made it even more special.A big thank you to Kiran, who made the whole experience even better with his kindness, knowledge, humour and genuine love for what he does. There are always a few little things that could be improved, but overall, I couldn't be happier with the experience. I came home with so many beautiful memories and would absolutely travel with Omaya again!",
    author: 'Luka Novak',
  },
  {
    destination: 'kyrgyzstan',
    trip: 'Kyrgyzstan · August 2026',
    rating: 5,
    title: 'Enjoyed our trip to Kyrgyzstan',
    text: 'This summer I did an incredible trip to Kyrgyzstan, and I am genuinely happy I had the opportunity to discover this beautiful and still relatively unexplored country. What I enjoyed most was the variety of places included in the itinerary. Kyrgyzstan has so much more to offer than I initially imagined. I also really appreciated the opportunity to experience the local way of life rather than simply visit the main tourist attractions. A special mention goes to our local guide, who made the experience even more enjoyable. She was friendly, knowledgeable and always willing to share interesting details. . From the initial contact with OMaya Travel to the actual journey, everything was handled smoothly. We always knew what was happening, questions were answered promptly, and whenever we needed anything, there was someone ready to help.',
    author: 'Gerry',
  },
  {
    destination: 'kyrgyzstan',
    trip: 'Kyrgyzstan · August 2026',
    rating: 5,
    title: 'Excellent travel agency',
    text: 'Excellent travel agency! The trip, the organization, and the entire experience were top-notch!We traveled to Kyrgyzstan.',
    author: 'Daisy',
  },
  {
    destination: 'kyrgyzstan',
    trip: 'Kyrgyzstan · July 2026',
    rating: 5,
    title: 'The best trip to Kyrgyzstan',
    text: 'We had the best trip ever to Kyrgyzstan with Omaya Travel. Everything was excellent from start to finish. The girls were knowledgeable, professional and very detail- oriented so everything was organised to perfection and every question was answered so the trip was completely stress- free. Highly recommended for anyone looking for reliable and customer- centric travel agency. We will definitely be using them again.',
    author: 'Eleonora Hadzhiyska',
  },
  {
    destination: 'kyrgyzstan',
    trip: 'Kyrgyzstan · July 2026',
    rating: 5,
    title: 'Absolutely recommend Omaya travel 😊',
    text: 'Our trip to Kyrgyzstan was absolutely amazing! The girls had thought of everything, down to the smallest detail. I highly recommend them! ✨',
    author: 'Medi',
  },
  {
    destination: 'morocco',
    trip: 'Morocco · June 2026',
    rating: 5,
    title: 'Best experience ever!',
    text: 'I had a private tour organized for me in Morocco. Both the communication and the overall organization were excellent. Their local partner on-site was outstanding. They met all of my requirements, and the experience was exactly as I had envisioned. I will use them definitely again!',
    author: 'Petya Doncheva',
  },
];

export function trustpilotReviewsFor(destination: string): readonly TrustpilotReview[] {
  const slug = destination.toLowerCase();
  return TRUSTPILOT_REVIEWS.filter((review) => review.destination === slug);
}
