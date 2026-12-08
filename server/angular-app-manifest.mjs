
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 0,
    "status": 301,
    "redirectTo": "/calendar-2027/september",
    "route": "/september-2027"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DhIM_TXk.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-BVeF_iYN.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BVeF_iYN.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-fHZQ-SJa.js",
      "chunk-vPFpDsEo.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vb9j34xg.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BAyWWkA9.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-yTpRDVJU.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BHW3HiGq.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vCIctvJP.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CZOwswVW.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-PsaENepl.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/private-tours-your-trip-your-rules/describe"
  },
  {
    "renderMode": 2,
    "redirectTo": "/private-tours-your-trip-your-rules/describe",
    "route": "/3122-2"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bj-zr2zH.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bj-zr2zH.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bj-zr2zH.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bj-zr2zH.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bj-zr2zH.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bj-zr2zH.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bj-zr2zH.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9-TkAlP.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9-TkAlP.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9-TkAlP.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C9-TkAlP.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9-TkAlP.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9-TkAlP.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SdYTzfR-.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9-TkAlP.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SdYTzfR-.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Co0poZhZ.js",
      "chunk-CM-TKhf8.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BsUhnejp.js",
      "chunk-vPFpDsEo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CeR9Tyb5.js",
      "chunk-nHonFD5Y.js"
    ],
    "route": "/the-complete-visitor-guide-to-rila-monastery"
  },
  {
    "renderMode": 2,
    "route": "/not-yet-but-soon"
  },
  {
    "renderMode": 2,
    "route": "/omaya-travel-license"
  },
  {
    "renderMode": 2,
    "route": "/privacy-policy"
  },
  {
    "renderMode": 2,
    "route": "/cookie-policy"
  },
  {
    "renderMode": 2,
    "route": "/termsconditions"
  },
  {
    "renderMode": 0,
    "route": "/standarten-formulyar"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-C55lBsA3.js"
    ],
    "route": "/404"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 16302, hash: 'cdc9c37dcc07e9ab4557bf49c81a722ff6a8dd31cf95e1684670ace4f4a48a13', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'ad966d383807fcc72dd0492a439b47816b398d71663e3255f8199b132b858d8a', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 111664, hash: 'eea7cf0abf8d97a2d97b46d5c7d7f3c412d31a42839a8f34a08e99a7c5d48b52', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80212, hash: '71756bf4f040718434f3fdec90d843554e972c37aa7e4fefa535be632de8ba01', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99651, hash: 'ad2cc708004d8563cc45962b388b583155992aa6fdd3d66ad4fbe58dd433327c', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67495, hash: 'de7440c66da4a3a421072533724e7b51a78909975114799c87b2964d594df911', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83521, hash: '5695bfa1f81e8dc807f838c12c6a13e7d63fdc2413a849f697c4a9f14bfacb1d', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81730, hash: 'badf239044b51a80f34e7e0d6b210e60ff96c0ca3aaafd62a7489fd1fb3d815c', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82345, hash: '7e1cbf7b590a6d8bb62066acadc65d451521f4b4235870540ffec74c587ca897', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85660, hash: 'f79200c5aabe1178cef0acf00506883734f6762af591f14474b1ca4d8c1b6c78', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84166, hash: 'd9a9489b12ced14620e8cfe737765ed6dd0055f861acad06cd8b552f7c5ddd7a', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90220, hash: '1c15faff4a3d02904fb19b0f35385661f378db014b137beb193941883993bfe0', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77369, hash: '9bc54928301b8b35b3e8c027dba5748951c6f70c0c3f4fe29ec30cd8f1db78c2', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76792, hash: 'd6f1538f21a81de128ba9b120e86900b3c65065a0bc465d3b6aef1e5a5c8db9f', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74710, hash: '2ebbdb1084c9d9fac87cffbcbb798401acc26ec0e24eb409a771c5878cf7c025', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67465, hash: 'b0b16d70800872440b9bcd20dcb300abfd1280e4893528d458c18f72306a33b1', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80574, hash: '575c861f2cc568852ec66c5e2e20524dfa42bad6075affb23f083b1fd2f202b6', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 141203, hash: '1f01b7a69298280754b880b21e351eac4b2c0adc42eb7c47a3800095dcab7510', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 140567, hash: 'ba3317c8c128784717214052800e84eac04fc1f78a1576bc695980909e6f19f2', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 138176, hash: 'a3f95d5f17787503badf8e2b131d0290d2cf12872702a3ea9d159bc327679c72', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 138797, hash: 'e2710c964acca923f3d50d707ce70880af8d3e62013588e10197bb6ad9dbf441', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 134416, hash: '34469a27a9bb407806e6d27a8f2a53fdc7bf9415a3ef994e80b7c8bc86954a1e', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: '9041326fbf2c2f87a65828c31697fffb8ad554205723708a588e6a2af155795b', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: '18343e774481911695f2f401b17251854dc94c837b91130d5e733cb221cf613e', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: 'ef83b30dbe390db0f5008fe8cfce7d1e1b57d61dd9b2be277e5895836f3e704a', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115951, hash: '879c79eddbb42ea4fc519da86e5fa6c860cee8725a57ac1dd700e776a0fd2062', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115734, hash: '6eb2e1197e07c6f15dc756f29fc32655ed7615326d6d842384594f52f060a111', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68295, hash: '5742c94981ff6885671af44064e2d6e7ea427c8d7186e086abcad0829ab106dc', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: '575cb47f76b39597c2f11eab7c71c223faa9610932f9143497ca55270cef3896', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: 'b15f35082612a78838864e0a0162890665a673b4b28d25db199f2a33a3951fc2', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: '8872ee9c356d773233f929de6d1f708bb34b6d390b8af9f332366adcaf64f156', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: '47ecfa564a8ed176b3920b39d8480b19cfce4d26f51605fc420998b9947c221c', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88108, hash: 'ce3527d13388d744ff715dadac93c54aee1f04868207c2c6b1b71a57f785ee7e', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87885, hash: 'dddc8dbd5bd6e000d71ac92f7ada1f327190feaa0747fee2aa1d8ddf04b64aa8', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70634, hash: '4cc041682370d1be5c2a89f8b1293d27e721695ca533d44ec06e745553c9a002', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96703, hash: '4d0e2c9625869a0d36c3d44a5a61f7127a8f6823072dc6d4ea82b5156fdc905f', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70112, hash: '6910650b135ba8df4b17f30277fc7806729786be87a3c3408f3fd728bfb65e6f', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 134368, hash: 'e21df543aba0f56f0a14bcd1be9ddc10cfca60d10285c5bcbfa05c38fe17204d', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95117, hash: '2ef7c1ac6614a28b8aea908f1d089878e3e9bf007db1cd9e4e625692ba49656a', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107826, hash: '52856b9be27cec2c2ae8341db729a8276849aaa65b49efb9068f09ec0854f583', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95330, hash: '07bd55e2dff16c4bb7c9a0f2d27c3fd037918aed3db540ec523644232cdc9dd7', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94504, hash: '6fc4e17355134c9ae97ea6611454410b91a7fcb783afb9b1d1f80954fcee78ca', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88209, hash: 'ce00f702a82173f994d1f4737ecaf5193e3633b4dc85efaf146deeb8e1dc5c94', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82615, hash: '962987a0e99b04e39ed3dc8a8f9f765b8edd40ff7dad98738d30702204619715', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104659, hash: 'e409a82fd8148f6d109d42c4760e09906adeabdd34457edddd890ae4ca533a6a', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94656, hash: 'aa01cad50bb196f8633119f5a3d73889b80eaf18121d9a8895e1e0f8911c322d', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94577, hash: '9dc4cc2bebee2c9154df24057b984119fb94f24479315cce80c1c1ffed2e3c4f', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119606, hash: 'b7bea4d8806bfe754161fec610d951e6d7602465407bf2337242111f1064ff37', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103941, hash: 'c04fd48ab9627a814e0c13c9278de435d354eb8a0ad4014f2ddd9d43b3b72015', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108003, hash: 'cbb3bd9d2dbe18bdb5cef6ce886ceca3affbcedee9ac3a3f7217d46202ccda10', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118837, hash: 'd05426079d5a8da8f9c347deccd909b6123bf3696b74f0a1be8b8dc04de4990b', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112465, hash: 'f00e36a8a7357269bd917c3e4e9db1e4433611acd8aaf453cf1e013b6ec84bb2', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 135689, hash: '1167e08b6a34baaa61828a7229c8b31cbb2a992a5a54670b9ab17e46ffd79d0f', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 137669, hash: '287e39f7e5260d4393d973ba77da2dd60ceeac3287e60d1c5f8b6ffc917858d5', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 135153, hash: '0755a4e2296bd35c4278362b05c4f563c08e85205bc2a153016459c2835516d3', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 135815, hash: 'd9e4cfd0a484bfefbee59f26cc0201332a234c65b5b650e82176e0f5dabdcb3c', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 140713, hash: '500568c4d6d99d59e53a63d1cf47ef6d09a45217bffb293e705bc602d065a986', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
