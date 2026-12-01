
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
      "chunk-BlGYPWuK.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-B2ABQeyA.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B2ABQeyA.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BwRCvFWE.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DWbtitW3.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BQAm9uwZ.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BBiVIiHa.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-QCmrzITS.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CRZPRciG.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4uFEkuO.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BgSzkbDg.js",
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
      "chunk-BbcoDVhM.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbcoDVhM.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbcoDVhM.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbcoDVhM.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbcoDVhM.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbcoDVhM.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbcoDVhM.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-o2q0gdmf.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-o2q0gdmf.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-o2q0gdmf.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-o2q0gdmf.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-o2q0gdmf.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cl5rxrbO.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-o2q0gdmf.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cl5rxrbO.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C0K5Gqku.js",
      "chunk-sZUrftCR.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSzLUOgF.js",
      "chunk-DzchuaYa.js",
      "chunk-B8Va3s1V.js",
      "chunk-CWadgLGG.js",
      "chunk-D1sSRYhr.js"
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
    'index.csr.html': {size: 16302, hash: '8decbc69ff3879f0d30ceb3e350867fc0cbabc8a73a390874bb9f94b6b662cc9', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '860c8e64b0b97cedfd986938999c555869d970b2d53902b41896b137ecddf6b7', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77369, hash: '5a4fb358fc52be340431390bf4386572a1c04fd956345190f3388b24a50a840d', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76792, hash: '51086d6f1f615bfdb4306e9939eb8d8d9e794d41dbbfb438ffe9a4f97120aace', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74710, hash: 'd2df309579d3f5349b03cc13e53f866830a2db078c3f8b3434b1ddd38534d1c0', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67465, hash: '248fdefb09980131ea50cc85138b20503770b125da8ea942faedc5e6f70d3d92', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80574, hash: '50340d6c65ae007582479d404956226ddfa03ce2d56943315f4d9cd23c4a4737', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81730, hash: '9918c7d3a578d513c95bf8f54776ae8f6b2260942eb0ace3f52f2a886dc08a58', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82345, hash: '3ba49dedccee3220c66ddf6153d735ccfa4a8a801e788793cc7ab8aa8e7e29c0', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85660, hash: '1cbb4b16fcf27437a29ffbd0ced031e59522277f84f9fc5d9e334e6e919a7e2a', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84166, hash: '04edd825a063fadaded58522a0fb48e659a800662530b6140cff14dce533d99d', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90220, hash: '7bc26b255e848101bbed8421c35c1fe02a73574ce91e43afc82ad6ed8bc301da', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111664, hash: 'c1da54d0db98ec840da9294931dcc2ea7fe0c3e114e0e83ce1b57ce7a930f220', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80212, hash: 'edf09c0bd250e4bb3f7af8166cba8c5593146f2502d7e76d9e2c443b9de41004', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99651, hash: 'cc67b86aa30c978c8e7c48fdac61423dc67dc1d655ce7a5aa410182cbb537a24', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67495, hash: '56afad85466d8bf3c7ad4a0ee2664c94e65c23950a213ee7b066f74669d95d41', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83521, hash: '025d1fa4dd5b1a215642898c18ce5e789d4db99619ee742183cb02b5a8d7148f', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68295, hash: 'c1695179931d16967acc0036401cf94781a66984bf51e01eea1956ea361990c0', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: 'bba6c24f90bb99ccdf586df1b39ddc76e99e8e63b7c67361d51830fd5a2aaaec', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: '97dd8f2113d2ac105850b5965100f57a5b99f18bf17b02905d9c82a899288851', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: 'f04b1a66c59a68c66c6a3a05429b415e7e9b008d31cd830b378e4ba7ec1190d8', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: '7b613ac77afe6cbe1a24583a4d7810d3d565dc233421157beefa9c4ec96fec70', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: '11ef4c12e42877250daa7ec195113815cfa9def969303b48ebb084e17dc9d709', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: '592bc92f7142727275719c72f7dc9e07a906b243ffbcef72c84776c50971d51f', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: 'b7a845a226805bd7bb87be83cccc377b06d1369ef93b5827cff08948e40cb35e', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115951, hash: '4691a9ae17797324c6606b0062c39cf05f1e25a6bcf24e0b8c60b649803bc9cd', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115734, hash: 'e7db0e8b11a2ac74046f0fa8253946b5bcd9ae72d70f582e614967ab2c9239ed', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 139591, hash: '08ba541d1ff5f23801f718a13ab7b89034e00e9a51982d4a44acbbcc332bd95f', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 138955, hash: '6840503d7e2c65cc4efd5c6fff80cc5f05eab0af23ca6896cadd03df8ebf4244', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 136534, hash: '44a22df6ac455326c90ed4c94d2715b6afb8a1640add477c0ccb834daec54a6a', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 137200, hash: 'b4a1989c5b1c8c178390ed8fee13b0673c1d2c49fc45e841830f4c044a13623b', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 132774, hash: '045144f4a6e959701bda3550b9885ba513fea194754bfe52138b53e02384fa92', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88054, hash: '524e95f7691c527e6dff1871d6bd14998b7ab4231a26cfef77174edd92538117', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87831, hash: '4a967f554b36c6b72aad88b29a687976dac2196f4fce204cf23aee4cbe681fcd', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70626, hash: '64366d22aee7a439ae9569293dd0116cbfeb51dba812587627c365f096a191cb', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96614, hash: 'c78fbf2d70ea360d81e30409d097ddf7d5fc9c0e7c293b2eab6e494a3d775ed1', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70109, hash: 'e736d8f9d84022bee8098ef768e3d69c91090cbc3e5942effa67972e4fa365cc', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 132807, hash: '4bad1b571ecd4f8dddb8727400a94071172122a6a1648b1054af4d3578c2bbe3', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95117, hash: '0e0a34b771b0ead2d092baac26c7ee6bb865f49e4aa7f7180da0a15e473ffb0b', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107826, hash: '85fab237485aeb07c2dcb81b183b09ccad4a43140748a6e426c59398889d9b04', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95330, hash: 'ebf35a3017fb63e15a6b1db97a53dae36b6705ff500ff12e0fddbdbe898d537e', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94504, hash: 'a590c35432c8d020b9960eb99e87e020b20ccc4cf5456b6439b658f141e9a762', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88231, hash: '7548b1ffde1ab35c2e399f30e526cfeea44575f1ccf223dc1fa7c5834c350c20', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82634, hash: '71d39a3b253d75f88c2ee759334e8b136dda172f2ef379234fa3449f6beb646f', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104571, hash: '5f96219eaa0a814e5ed72c53a7731a54b93be4c27e3164a9909c0d295903791d', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94602, hash: '0ec500db3403462484219ed87c0a24a87afa04e5ada4625e80ae3050e1ad6eba', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94523, hash: '5123fd34a7063cdf01ec3dfc071b13db43e90a23099b0dcb35e8ff5d20684e9a', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119501, hash: '9ab6e3870cfac33355886bcdd0b23618c98bc18804a194011b651ce838687189', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103877, hash: '004d348fbd5835043920f0179468ab3b88280b5cfb15e03eef73dee0ceb34baa', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107920, hash: 'c6f8f8602831fd739e9b08d44f01fa593d85a393fc6f934bfbd1e1e1c00cd568', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118735, hash: '2d4c99adbedc52b81932519cbf70b7b04b557d5bd33ed4da993e5a7363b68a70', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112385, hash: '1dd6ba3f3c28c60eba8bbf0cb4a906a90f81f3c8a7d391b8744cb6acecd7d928', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 134129, hash: '25b39af3177ca2ad177d9e2b1292823588c01d7ede566c9842349d6696a831c4', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 136052, hash: 'f77f31c06a58f5c90fae2ab6d5730bc9f629e27b2501f203c1fe91a87a6c5cc2', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 133599, hash: '74a206b457ab6cb03fcb5160f3ba1b0df3e5813f4278beea37bad888e12b0035', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 134225, hash: 'a4befc4598683cd92cbfb6901ea204d2ac1bbf3563a7e5beb259812ffe836279', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 139128, hash: 'b9923cfc945a800d5aeafac33bcbd80179384f174855b1ae7516a41b6f76dc0d', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-YRB5OAQZ.css': {size: 14437, hash: 'Jqv395uo1e8', text: () => import('./assets-chunks/styles-YRB5OAQZ_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
