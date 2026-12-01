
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
    'index.html': {size: 111664, hash: 'c1da54d0db98ec840da9294931dcc2ea7fe0c3e114e0e83ce1b57ce7a930f220', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80212, hash: 'edf09c0bd250e4bb3f7af8166cba8c5593146f2502d7e76d9e2c443b9de41004', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99651, hash: 'cc67b86aa30c978c8e7c48fdac61423dc67dc1d655ce7a5aa410182cbb537a24', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67495, hash: '56afad85466d8bf3c7ad4a0ee2664c94e65c23950a213ee7b066f74669d95d41', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83521, hash: '025d1fa4dd5b1a215642898c18ce5e789d4db99619ee742183cb02b5a8d7148f', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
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
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 139618, hash: '474efe7295c333d7bdf92608b4bae7874279648e29d02563e89b75de45b47c98', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 138982, hash: '55f4fd48cd9b0d5793a35ff50d9f27b635daddae0c43c68e40021e420c8e3fbf', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 136561, hash: 'f953524c5adf3d5660431208af799d5e023c8b15b05a0df191818ea017768f62', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 137227, hash: 'e2c2064d5ccf7bde95fc6eb5b89674041a2e1bd0ce5d9e650eedc25c8038e1d2', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 132802, hash: '88c9645bb3050192d96ae0211fe8a9e157e1ac328da4960b9c6e82f4aa9697c3', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68295, hash: '983e513fd1543efd8b8d75d1dcbafb5b5429b9ca33f726ddebc6a0550469c9ad', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: 'b82b48f2761f36c384294f2913d7e0981ed062ebfb1023547711b3648a6096eb', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: 'f0ce304aa841ce016b45e0d911f2675d45ab9b82f4b4d43b993c8ccd60251f1b', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: '7c48bd35069cb2cf4fd95b75fcd4d42b36b3dcec5202bbb0a05accbcdc3ab9e5', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: 'e99085bf9602c05bec796f34748d8f643e8e47b4d708af774e09a4b3bafbea95', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: '54c695522ab461b672bb6f9eed9d098cca2d8e173d8a45c923e63a2854766ec0', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: 'be3e177a694b77703b7140f61648bba79cfb9a131f91b34a8536d5a910cd44e9', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: 'fb0a795844c1ffd11e703b553759e11bddec6c6ad26577fbe33b5df5556ce513', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115951, hash: 'ec490c73ec9830f09110f37afa1eeb68c552f5c5284dd139e1e07c66e3564b0c', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115734, hash: '28d659edbcb5e32297b0f9d56e2279dc37de4130f5bbd39c0731b5e059b0560d', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88067, hash: '2da249c6e786a53464ab7a2669f60a2b787e0c3b3678dd3efb3146cb12a87dfa', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87844, hash: '47d277a627fda745d11ade7e824251085e6bf6f09c70f8963971cf5a0b0b01de', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70634, hash: '88abb6682388aa82ac30dcd127cf87b313abdad93f78af980ec8b3e553a6cb57', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96634, hash: 'fbc9a3b7c4dfd0a6a553c4f11a545ad69d1ef83558ce5b0bd7fe52734d22aac3', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70112, hash: '28d820443a6e440d44be714acc5eb51afe6f4fba1cb7f37bf5922e5bda615ac7', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88209, hash: 'eeff7321f441b53a0bc2ecd0f7b21d26d219757e5506f6e0806151c41a1d2e84', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82615, hash: 'dbf638fc7a631d7375011a14458c86911f5a4cfa490ba4e3d3d12f8f8326ce08', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104567, hash: 'bd3c102640dde3c38f75c99b4b6cf7607a99b7a54c01b8ea6ee23424b0651e6a', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94599, hash: 'e9857e9d52985c945ff2fe6c45682f804f1fbc832e25e32dfb4a9744f6e411c2', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94520, hash: '563e7d0155123f95986168aa280cad6ada994303c23491ea19b4dfa29e6c8606', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 132767, hash: '02d05fce5bed68a5f95c8fba1b658c04485773b56d49e5ca678d3b6f4282afbf', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95192, hash: '912f7204286372c38d9f29642f5c48212e65c4b22db03b8c5c0479a530543547', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108022, hash: '3de3a29260edaddfe1f484aba61e6fbefe40958339f4c7d5f10ff8949d507987', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95424, hash: 'a7eaffdacbbc4d36b9782e016683d23f4657e88c0857660d94be1eca9245d0b9', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94579, hash: '891370ec5cf65810420f185ff67d0f2c61e8ca9cd5749e585ee70f6126bea143', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119606, hash: '35247b05965d3e287a415a364f1d6a13877a93ac94df5c705575653b1dd936fb', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103941, hash: '530ffc30e343d9eb3a4bfedf03156d057e061097364e88b6fa8a0a7f849f8dc1', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108003, hash: '64be8ef59260143724d90ddad02242f800b944b03bae6ba7fb5120de99f33dd5', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118837, hash: '5cc45f92166bf486b24e5432c3f2d70b6ab6911e79834dc32181d86c48d34f7c', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112465, hash: 'c89a3048aac85bab5105d3e12d6bf121a092fc0807c001f3b7132f698e34d702', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 134176, hash: '84ac38682d7e11640b89d63a74101eb7367d99280b790f9619eb6903047a7ac3', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 136085, hash: '059f86e61813da1cf6225371d3da911d564e44378eb734b831511e0ba7de7614', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 133632, hash: '2ab300ef02849b6eea66d38aa8c65f4d04444936054161bd454a403289500f78', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 134262, hash: 'e69646e7d9fbeb3c04be14106361b30e1b8fa2bd7598675de3e975c0a9e486b2', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 139164, hash: 'c2fcc29b4d02c0b3d8a1253a18db08f029dbd833ef4fc135301feb4b2b7e53d7', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-YRB5OAQZ.css': {size: 14437, hash: 'Jqv395uo1e8', text: () => import('./assets-chunks/styles-YRB5OAQZ_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
