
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
      "chunk-Dlu9-YAz.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-BmDIrLhM.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmDIrLhM.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DwH54GkV.js",
      "chunk-z1aa9g46.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BgXfM2lY.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BCw8sOgO.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9w-1MvQ.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_CsXgkQ.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BaIy2hSb.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bi1rSJez.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPtOV4vG.js",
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
      "chunk-Cc39nm4k.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cc39nm4k.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cc39nm4k.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cc39nm4k.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cc39nm4k.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cc39nm4k.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cc39nm4k.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BA8bnue3.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BA8bnue3.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BA8bnue3.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BA8bnue3.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BA8bnue3.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ck3WLMuB.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BA8bnue3.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ck3WLMuB.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-nDRIpSUs.js",
      "chunk-BLPa6-sx.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DREn-E1x.js",
      "chunk-z1aa9g46.js",
      "chunk-BYe26AN4.js",
      "chunk-DgKQnuY-.js",
      "chunk-BfzKAUfd.js"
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
    'index.csr.html': {size: 16302, hash: '6e3adc94fc66fe33134046270b4d0c0f411cfaab15562059ee13d2ac546028a3', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '4bc069c88a2dd914328ee5cf763152363bd4be4a198d3ddcb5b5f2a1f5aed684', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77369, hash: 'd8c86ccc7cddd7bf8bd6ea86298d68ffb6dee7c464bd930e2c5aa6338cb7f396', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76792, hash: 'b4478b1732ff8839d4028f228792ed3fe6998ecbfdab5b377490ac8b2b7a2543', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74710, hash: '387423008cc9ad9f32137e05be418ff30cee13d0ce188973d8484047d50b1a3a', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67465, hash: '3903f63b7ee51bcfd4e90ee0dc0d708e5843d83330925018bc3d86c9d5d73751', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80574, hash: '67aa00416fcdd861d02062d83cbdd70bf36ddc0de456ec859292ecec7842c9a3', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81730, hash: '483a4a2314df0c074e09e4ca24441fa6183d03b4cc91d3b9c900145e10e80292', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82345, hash: 'aec3426407adac7755b4579311f5b348e3e002c1fff272bdd63497eef296e63e', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85660, hash: 'a66fd788afc8dcd46b38eb242610a6c36269ef132aa77b7c43adf93d64f20593', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84166, hash: 'bd1e1a1ea222d20bd51e8b3bebfe9fac552c169767bd7a3962976c0d2779205e', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90220, hash: '7b323eb398b5df98a32b7997dc4fac0dfee210e38e97b66b106d19e272599905', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111664, hash: '2c9a5e1971cbe7ff367982d3af6c8d4678cbb33dc16d98cd071d0f4db8788571', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80212, hash: '824d4718dedf3c601976db8697edc2e1d63c72f67f8f498f08fd2002f75143c4', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99651, hash: '299cb71be9d744a192380287766048b1ab5798879156c23443aaba134aed2103', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67495, hash: '4ade3b4466c838e23ee5e180572e61d994dba94888c09967062b901db426e246', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83521, hash: 'a4cc002034524e5e78ae56d08c38e2308f1cbc0445d94582bd07216101f58b80', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: '050ace7514ace6846dd97c4c14db9a14b7b06e1ba61726757f8a502e93b0cfdb', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: '62c97b9e860f360df28482c56fe3a2403ceb01eef717cedc41c5928eb1976484', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: 'dd9d056a9a206ab479ad55fca8745ffaa051f5112d9cec7cba4897e43717c5fb', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115951, hash: '0e7635713181434017cd008efe4194aa71b18a7c559da797f8cb4d321cc3a018', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115734, hash: 'fca420a1d80ef8edc34cb928bde841d6f9f0ae023d6ba36e6f1987e6ca64eb7a', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68295, hash: '1ec82eec935b3e4e0caf5e248a8dbfe7268301960cc92a6f5dad59b5fc9f6fc1', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: '2fb977ee37d15339e06731f31db55b7b4dd9a5e88344a8f7027a5dd63d6d2ec7', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: 'e2db90f2f85572e181f5308219987f83ab159af0fa8b5a39599c6987f49c0c51', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: '04c0a8f26c5aea590772828607f90853afdff31fd4f1b6de6b0c0558e0be42d8', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: '83510b7b4ee09dc812eeccc20d374692261b5164dbc6bc5c8ff4f038f20d0110', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 140368, hash: 'ca1f6a57b8e1cbdac110179efbddc32625e084d295de4a25d17a0e50bb2fc537', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 139732, hash: '93af09460ed87612dcd7c1e23c43b610a0950896f29807f26aac2509a4674fc1', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 137311, hash: '98626b30041a9a2adb63e9dd32fa877af64fc367f07b76a96efd3ed788adf4fd', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 137977, hash: '466caba76cb1989b3619b924c3a7fc4de1d6c4838d3796e4a387ca7b8adf73b6', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 133551, hash: '85b5a1bc28afa8471c482cd22f1cd06e7402f2d0717d5659c35a583adc7d1303', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88054, hash: 'cb31a244e11a23f86055d07a28e31f83110a3a926f56a3e8e68e59b06e64c315', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87831, hash: '4c14e322af8e7bb3a3a6eae2e5546fdcf2cb119dadfec54656aa09a8152dccbd', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70626, hash: '0e33f56531ccfe0dd0bcb682b327876ba2e4652659e8225a24e66d00ca5ac4aa', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96614, hash: 'd807026a16b379f265e448152dabebc88027615f72b2c7665d71ff0789087dac', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70109, hash: '05c3f699fd28385cba657e686be408dc8c8c90992cb0c2f342febbd421d1ca17', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 133587, hash: '7a644bc5f11ff751680cf85606928f2f25b35c69c6871958e9402f6527fa2cdc', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95192, hash: 'cae61a488c9f161b252aa1c10379e5f21b53715a0b4ebe201a869848a05253dc', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108022, hash: '71291e56b39d215ce923072ebd849780b4a5a3f426b7762c31732ca2dd87046e', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95424, hash: 'f39c511f46e1c5610e5d0abb838e4918290e08284f2da2befef51f3e77ddc6b6', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94579, hash: '8f15825d73616417414465b9436a1ebd427d0f2514a4c3be39035383ffe12be7', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88231, hash: 'f41ca92f1fc506a10d7d6478fe72982d9f8abbbd2af3e196ea86d34be3aec6ab', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82634, hash: '9c3933d0a2e1cb27bce1057b67b70ca7982bcf8262e093eace161e61ef27b04f', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104571, hash: '0a4b123f9d7feaf4df8b6a0c43115a35bf377a04fa1aabc8662ebf3aed44fa3c', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94602, hash: '8ba762105699110d12858424a3fcf2e80ad30c3c31f5358f805ee6cc818a7b29', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94523, hash: '224833692b33f58f768138fa95e5f5d132865a9f865527d81f51a32cea6b1136', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119304, hash: '62554a6f766ac49d5868b0931da9981d305eb1c9c6b735d2ab974cfc95dc7f03', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103781, hash: '413b9350389aeb282b41ce7ca3a44cf5d269eed4118244e4b37a9d297a178e4b', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107791, hash: '1869b3e9ee1b3191dc0b559d47b88de87cc039d92f1b1dac195709fcaf608a68', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118551, hash: '899e74ec4341b33f8272ccda52a1ca9fa7deb9bcaa0653efa76d8576a7febde1', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112264, hash: '69c1890035b4b123fc3d651ac3e4a191cb8ec58335d38d22eadc78779f4228b0', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 134909, hash: '9932e755dbd0af08e0aae676de649c6e428dbe7874db953e443fb785c8fe7c09', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 136832, hash: 'a0cef0a9e43cffff3b46e788b549d7e92d93086cf3836079a6f20fe34486d8a9', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 134379, hash: 'd0587f93dbbe130f73892164e171020875b2659bf11a4480c9cd8e3b08fb68d3', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 135010, hash: '4490100a6621a74934ed56b4b0b269c8ca5b40de9a8bbe88dda5bad0c648ba5b', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 139911, hash: '9462fa3c6c3901895c8499ec5f58d984d55897364bd56a5b4ff2f85dbd8f2bda', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-YRB5OAQZ.css': {size: 14437, hash: 'Jqv395uo1e8', text: () => import('./assets-chunks/styles-YRB5OAQZ_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
