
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
    'index.html': {size: 111664, hash: '2c9a5e1971cbe7ff367982d3af6c8d4678cbb33dc16d98cd071d0f4db8788571', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80212, hash: '824d4718dedf3c601976db8697edc2e1d63c72f67f8f498f08fd2002f75143c4', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99651, hash: '299cb71be9d744a192380287766048b1ab5798879156c23443aaba134aed2103', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67495, hash: '4ade3b4466c838e23ee5e180572e61d994dba94888c09967062b901db426e246', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83521, hash: 'a4cc002034524e5e78ae56d08c38e2308f1cbc0445d94582bd07216101f58b80', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81730, hash: '483a4a2314df0c074e09e4ca24441fa6183d03b4cc91d3b9c900145e10e80292', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82345, hash: 'aec3426407adac7755b4579311f5b348e3e002c1fff272bdd63497eef296e63e', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85660, hash: 'a66fd788afc8dcd46b38eb242610a6c36269ef132aa77b7c43adf93d64f20593', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84166, hash: 'bd1e1a1ea222d20bd51e8b3bebfe9fac552c169767bd7a3962976c0d2779205e', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90220, hash: '7b323eb398b5df98a32b7997dc4fac0dfee210e38e97b66b106d19e272599905', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77369, hash: 'd8c86ccc7cddd7bf8bd6ea86298d68ffb6dee7c464bd930e2c5aa6338cb7f396', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76792, hash: 'b4478b1732ff8839d4028f228792ed3fe6998ecbfdab5b377490ac8b2b7a2543', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74710, hash: '387423008cc9ad9f32137e05be418ff30cee13d0ce188973d8484047d50b1a3a', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67465, hash: '3903f63b7ee51bcfd4e90ee0dc0d708e5843d83330925018bc3d86c9d5d73751', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80574, hash: '67aa00416fcdd861d02062d83cbdd70bf36ddc0de456ec859292ecec7842c9a3', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68295, hash: 'c13db192ec7b16c575acf96ea262fea028cf8d508cd8fd7dcd7b4a4eb73feb20', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: '80eafe811ad054652c37b0bc132de11a260b4fdfc481e3d24ceffe902df09e42', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: 'b3244e22db215243b60b7890310d79311d766e1712eff9cb502d43020865eb67', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: '4124af23e12eacf9cea7966a6c4c01347be1c50715c336f893dddee74382d2f4', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: 'cfd837081f3758dc39dd8eba7323f70f87d01a1cede570d328750dd8b4f5e867', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 140395, hash: '9f2cd2ad84821e0b8b3d47474d09ddaabced25ae2adeb4f2e877d5d8d3f23591', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 139759, hash: '3990dbe398afaa02b297a09c751e109c0396cb145f17173f8241d2edc7f744f7', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 137338, hash: '4729e41b204c36a6f62eccb85130b4228f00ea7637b11a0a7b3eea5c2c19f2da', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 138004, hash: '861be98bb0e739d6e6f3a55fc0ed2f258228898f18ea8fc3e505df3675a489ce', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 133579, hash: 'cf102fc5594d754657dbd5e6f1fed04767161f9265ed613fc844f55e9a91dd2b', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: '050ace7514ace6846dd97c4c14db9a14b7b06e1ba61726757f8a502e93b0cfdb', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: '62c97b9e860f360df28482c56fe3a2403ceb01eef717cedc41c5928eb1976484', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: 'dd9d056a9a206ab479ad55fca8745ffaa051f5112d9cec7cba4897e43717c5fb', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115951, hash: '0e7635713181434017cd008efe4194aa71b18a7c559da797f8cb4d321cc3a018', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115734, hash: 'fca420a1d80ef8edc34cb928bde841d6f9f0ae023d6ba36e6f1987e6ca64eb7a', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88054, hash: '022a6b641b265d84f73926f2eb88f2029c2bb02d4fe74645aa012893a5072e13', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87831, hash: '04408cb103a17f276004ae8df7d975aa996f46fef9df28ad29958fd05068f8ec', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70626, hash: '9be265ce56a2d715ab6455b8c54ebe42e98ab7d5008dd2346df65bad23ec462f', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96614, hash: 'bd32761a04bd51272a513c9d4cc09cadb9f7a50eaf6ff5dd16320f74e8a2bb95', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70109, hash: 'd017a91610a5fadbb2e4caa1ee1d76115e953d8abfadffd17ef578773904b551', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88209, hash: 'ddee2132c156fc0621a71d0cc49fffd9dc9fa1ad3140ca2ddef22f735d611356', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82615, hash: '5772eeb9223e52dd91d827a6da45f5578780e8d761f8f5cd3deab06a00d45251', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104550, hash: 'a11a041e3314463f8664ab5bc8f6de80c33349e09e745263a0336f512afeecc9', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94589, hash: 'e28eef92e6b959b281bc5d6c875142d133a28bdf7c9e4074e91d2ac8eaba2e96', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94510, hash: 'd500ee334b98b937f712a5ad4f58f1a38bc1b20b1fde5d2d37a7462200918037', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 133568, hash: 'd526f0a62ac2cb6192fda408fd2fb82a14cdab4288bfda367f86351a85583f5e', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95192, hash: '16143c8d1856c5d84cdd16897160873fde7c8bb7d0313b590c247d7b339d612f', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108022, hash: 'f4426efe6cfb0409c955223df06110d3bb8fe370b4123f7f9e602665940c3011', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95424, hash: 'cc12f4acfc374beb26c291dd730389e03c576bc40d90d7dd31b366a2bca95ec7', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94579, hash: '68d7b8508bc2f126597f44d690a8f38f83661bcc63c2f2d311e13390eafe93b5', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119320, hash: '925a57c18006993573e8fba6f25192b69e84b535cc9859de5717aad51e6f3546', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103799, hash: 'bf688906a3949994b4053fb97769d58909deff8620c6d9e43ad40716dc374711', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107809, hash: '74c22b6f0b6d2f9fc8be52e563f5ea71bda63e5b229fc4abca48794bd11168ec', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118567, hash: '70159697c61229275f95932c47ebb58eccf43b46bbdd0b7b7470a12e427b628e', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112288, hash: '6eb684f333302fa992bab9ea80e2f83c9f1fda84962661b4504b0bbd9cd837fa', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 134936, hash: 'b632bef0191bb9d1d242a49da34b6c8afc8d6b0645da8335b3ca28a520b76fd3', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 136847, hash: '5e780b781a44aa2e5eaa1aed1d21539679f8145d33b6517ee9911db5d87dae81', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 134394, hash: '7aea7124b2690a2f70d1ba9ead43129d2ffec2ee2f691bf36442a7791dfff538', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 135020, hash: '3ad6cb93f8fe554978b6c99aa89a42736c1bd17e869549ecfccdf4e44b969a54', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 139926, hash: '51e7371b197bfba24f789dc7f332802bce7173a9c6a4689e7f57fc6c49f2f3f1', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-YRB5OAQZ.css': {size: 14437, hash: 'Jqv395uo1e8', text: () => import('./assets-chunks/styles-YRB5OAQZ_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
