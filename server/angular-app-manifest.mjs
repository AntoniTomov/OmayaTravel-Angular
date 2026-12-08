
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
    'our-story/index.html': {size: 77369, hash: '9bc54928301b8b35b3e8c027dba5748951c6f70c0c3f4fe29ec30cd8f1db78c2', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76792, hash: 'd6f1538f21a81de128ba9b120e86900b3c65065a0bc465d3b6aef1e5a5c8db9f', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74710, hash: '2ebbdb1084c9d9fac87cffbcbb798401acc26ec0e24eb409a771c5878cf7c025', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67465, hash: 'b0b16d70800872440b9bcd20dcb300abfd1280e4893528d458c18f72306a33b1', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80574, hash: '575c861f2cc568852ec66c5e2e20524dfa42bad6075affb23f083b1fd2f202b6', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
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
    'not-yet-but-soon/index.html': {size: 68295, hash: 'c8d0624c613b6650b17351314d2736579343a292f1db4e74b8aa4797448657da', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: '56e57ad9f7613d0add3735bf1239daa282386d8a4623c4977ff774d4a65b7b45', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: 'ebe74d8526bc84fb42a502ed8c9a3c8ac6f981c651858435fb38d193ab09b0fa', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: '43c1fd75b9d28cda53f8ef82ef6796b855ee56d98d9d577548312fd0e77d95da', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: '3006716dff3292544e6887d77064063847647eb4beaa98dc4cac74e3f981f663', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: '521ce8b6c9266cbfe9f8d9076434efe5a27c8630a94c169c84f6e384d19ab145', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: '1a0fd16c3165d42f4f086e992b1b385eda73becba43351bfeed10d99a1e0259b', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: '677822ff420f877f81cd86a8d79f1e2a36ee0d209251a3f732c98e72eb3e6b2d', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115959, hash: 'dcb7fdb4ac55bc748e8c5e35f5774647fef24b983e16bd80df8b100b94a8a143', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115748, hash: 'd6dc47d37723792bc12e4ad7aff15fb1bee5dda1529cad0b9cb2b1b28ac93ea4', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 141176, hash: '5cbe24a5a30f66c85c94acfea10d8124b37abecd7a8056de285fbd431856a151', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 140540, hash: 'fcec40317975a50a18854b09ef9f6352d50c274806002e46a3cf823632e36afc', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 138149, hash: '25225f1cf96b49dca9bcbc272ba71844414f62d8d92a20ac23e5b86bae393eb6', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 138770, hash: '8ae9a06c240edf3e1ba09f12247ad169f903c581d183bffeb565523e8d7d97a7', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 134388, hash: '2a2eb84a3aceb06f9f9fa44f8f14f2a25d1bb1ec305a7907172b52ec9975744f', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88093, hash: 'e0bb91e73acdd44a4ceb4cc0a07344b7c1f4213fb6ef524e889c1c6f35317c82', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87870, hash: '98f50696fc79d6c98f3d7a41f4c21d9928a64779be257000d0dcb2fbb199bba1', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70626, hash: '44fc41fbf2fcdb51532f34a873b0415dc6958a73eaa46993928822ad703a9e93', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96681, hash: '625e472c2b06273c570998cac9f11d6039ac7da439782f22367b8786c74a9771', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70109, hash: '912066adf8c1386bb5116fbccb66183a0da532b46204ac473830ff5a623b3de5', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88231, hash: '9514f516eaba318fece81ae6d009fe4471b00a793ec698c357fc6f0be16befc5', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82634, hash: 'cb3fa9b4a58204905c301315b87472102b31441c12fd88fadc428d4d7208b6e4', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104682, hash: 'a2a637ba6935fefff9fe123f87ebeacd2f83a55b9f6c8ed21a33c494a9f02c1b', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94671, hash: '541d2d14e9db34d40d18279ef3d4b0ac45daf5599e3bc566c465ae2aee140e25', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94592, hash: 'ed97752b4db3247cc011a04e3915c1a9c6f0bc8e70af81a38616bc2015c2d063', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 134410, hash: '66ff8bcbb9e2b29f71fdab81f1ee9944e41e0b3b82d4319f9d271b5b64509032', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95117, hash: 'f9409a6592a201b7c7cabec2b4052a820fa77e179ea563b0dfc8b0ba70fdf42b', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107826, hash: '47b91a06b7eceb29cc221c62a41325a4bb3badc3c61cf053f617f1433ddd5154', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95330, hash: 'bdd6a880d22dcd9f0d0b53a4bf8dcec515cee080b7f7b2adc4a6169d5da254c7', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94504, hash: '5fb4aba97d33296fa559c42612f1be3b52462919c06829159fb9ff27df8363f6', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119314, hash: '0662961f4c667ac44ea0a9f65a85c5ca6a77c555ee24e9745cf0adf22a3ea213', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103793, hash: 'f157d816842bca82e20184b5e1e36ba1d86b28276043ce0ddcbe8480d16c163e', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107803, hash: '52a0ee3e08c7a140a18375322ac140785b4f8d89a53f8d012d538985c5b81201', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118561, hash: 'f4d985d46a9782aae11a46bda582f3d112a143715222e589f9ebca3e6974ab44', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112280, hash: '482a6543496c3fd8c7e99a903ec82d3c53e5e2dce498501afb64696d500a4d4e', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 135643, hash: '487c13eab85a877cc462fc25026a30ace9e0c9d3514e952d7dee8a6c23539e3b', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 137604, hash: '84ec971ca63a110942b46d3e32b0f50bb4e07b6adceab7297b1f5f805048fb63', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 135112, hash: 'abcf7cfc418972941c123cdeb159dd8f3a8c68f17af4cf34cd4230b209f6b3a8', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 135768, hash: 'ba9ce7fadd53947f7de80fd7410f18e9c0f271ca82c98e1f9ebbbe54cd37d074', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 140659, hash: 'e0b5b24625858ddd424d186be49a1d143448a9178abdd9df1f6457c0db8f2163', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
