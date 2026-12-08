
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
      "chunk-BP8oWRfM.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DsAPhoV5.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DsAPhoV5.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D2xABNVZ.js",
      "chunk-hLN6lwp6.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BJNX3-qd.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Ky7OCvlW.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B5q2VAxa.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DWuqTTMe.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DHGtb3gs.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DI1Cz4lW.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-fcArLW3O.js",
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
      "chunk-DSu98IgW.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSu98IgW.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSu98IgW.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSu98IgW.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSu98IgW.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSu98IgW.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSu98IgW.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CdcCHc6C.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CdcCHc6C.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CdcCHc6C.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CdcCHc6C.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CdcCHc6C.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CdcCHc6C.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DeacW2CS.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CdcCHc6C.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DeacW2CS.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CCP2uSsZ.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-DTpMlz22.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-hsGoTr6U.js",
      "chunk-C6lN4pqc.js",
      "chunk-CKpk6ulo.js",
      "chunk-hLN6lwp6.js",
      "chunk-BDffYO6H.js"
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
    'index.csr.html': {size: 16302, hash: 'cd4aff2a17e2d8c1e8262f8bf684bfb8f6760ea7ab6596aaa28dae331d716651', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'c98523e0613a0ca1c8335bd362cc71d60ddec2ead8929db2109aff821eedcab6', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77380, hash: '5cfb9fbac73c697431047121fadd9e07e343f13e5ae0a61fbef35fb64a9b50da', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76803, hash: 'fc680b837723492af4d1343e03b0f473a406fd292c7cd426d2bd988647ad69d6', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74721, hash: '0c3ce847ca3ecdb558d1c419b32dce05b212631317ece95bf53fe6c38b1846aa', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67476, hash: '4111f6d9fae026666a979067445231588f724404dcdbe5f39542235bf9ebd421', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80585, hash: 'bd54d269863f0dff17b703c26b0ddfe4c43441f12fc4130ff136924125bf0240', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111675, hash: 'afba97e00e7770abcab057e45f29aa6a9f7e172f5a7ef762b4440b614c8f8330', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80223, hash: 'af8d8a8bf7783e61af41b5b03a8325559a127702be7650e099a7fca16a205e6e', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99662, hash: '56f63b1179e1e933402a458e9182081743c11264077c418a40dcd6767cad5188', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67506, hash: 'a066e0909acf732f45266d98f043ec4e47b3dc6e8069db1ca82b72d226b527e7', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83532, hash: '6208d46cf85ebd11e960334c674b713caef88dd343e824b73b7b4b2939de724d', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81741, hash: 'd0f5ef63bce69ffc563ae11b0fe598759a95bec65c810dd9d23e55bbc6e62472', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82356, hash: '14ea56df967ae27abba363cb873b67532ca2d97f702baa3740c265c7b2971a5a', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85671, hash: '0882fd83b13c57cfa8bb06199cfee9c5c305240cf90a2d4cbb38dc364fc46344', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84177, hash: '52b55a8a1153496968b625f0e3605ee8661eaf2176a825e31192113e0a3ec692', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90231, hash: 'e004c32ae65ab477329d11db336f38c6d6fcdffebe48e31e0a45bd7eed79bd3f', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 141187, hash: 'a27883b245bf8c291e7e9b417f7bb8a29e4a98472fbb997469bf803c0f3af99e', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 140551, hash: '18ac46f8f2e758b830908821fe61ff144bbfbbb3468d406c4f200d14f21f0f9c', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 138160, hash: 'd457f3606959b048e330fd881094afc5d44bff0d62ba2357cd251dc688263103', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 138781, hash: '4fc8959a34e2e6a100f2aca1abb24276b0ddaded68799eca661dcf6e69ebdcea', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 134399, hash: '143bd52433c8db96bc8018710b3bfb932757ecb53d3d5c0d831b4badbe73edd1', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68306, hash: '48ed60ddae0f050c535a888e2b495378678fc6612ab6eb7b75d01171f068c75f', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67576, hash: '7e5448fa1c121b9c30ff6b886bb951f1b81ea5e9b081ee5d03536b2c53868969', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77875, hash: '9b0bbd9efccb25c225ab4b61ee60fa09d2ef81e6a597d950d2646e72b02e6180', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76644, hash: '1c2353b29b7840f3420d8519278a79f098d7ca1601573ad5e5219f668d1bb099', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83341, hash: '458fcf463663e544bce2ac942d9ea40621ed6bc8085b4385aa8123d1b3969e00', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113606, hash: 'caa512b34f54a3aa825ddac2a31cfac8c03b8c594443557f9cebc92ee89ac23e', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104348, hash: 'd21d94aaff63b1f83dd39aebda563c735014bf6008de4a25054242c3f9659a51', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107135, hash: 'f2cc1137960db01d670009d2595632524b1ad791fbbf8352cb418d680e976c8f', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115970, hash: 'f10a4cf8d193cc0d544fabc2687fab81c16e1c0b103222c149fe4d92968ee75d', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115759, hash: '8d1d167647c033db8dbcc6e1e67fc240ee8d6b4fb39c15572567844a4af8c98c', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88119, hash: '25043d78881136ad20a03e710f0422a9ccc9a46bda956c0c7bc90b8d023952f0', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87896, hash: 'e1bb182d21c89104b3eaa4dfcbb0b41530d1eaa44901edc2927da2a3d80a0770', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70645, hash: '650ac4f2061f7dd39a89f9c80073fc6e00fabe35026fb8cf478d7eafbeaf6260', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96714, hash: '81e0d92055c209adc1fa084cd0181fdc1900d322b5c16dc0575891ef51ffacf4', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70123, hash: '1bb6a379083101a477a58193a8689fc848b4283a7d6505dab6de3eec0f16c7bc', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88252, hash: '1e563ae1e965065be3face5adf9faba26359327207be098c6f4cec3c815be7c8', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82655, hash: '67c92f4ddb292c670bc6768ff7bfb20c35d736bfac8117da8311989a9ec0e890', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104693, hash: 'e81d3b6fe878b6059bd2f4e1e61e68568ba41ecf57631fb188ac734dbaa760ca', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94682, hash: 'ed0e7b314128b22f5baff6eece13b0e6e3715d9f9a9ec58a32686c0d4f516207', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94603, hash: '3b44d2aa92788d7cc4496e69f5d26a017e082df10cf5313b8753da6cdb337a6b', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 134339, hash: 'c4631f477dde971c59ad233557995fd11c75d1fca698cf0d3da2a137e91a3bd2', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95203, hash: '795836160e365add05284de5b3b76dcf16b28c7534794ddd2ddd572f17041feb', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108033, hash: '46fdc9ab635df6ddcddbe27d0d3b220d90968b1bddf0a0cd8d4d648cbf126f3b', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95435, hash: 'ccef4491c760ca76ee134fa61f1b2050200858706aa8b751c56bbb5df2f5d87f', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94590, hash: '32fd86652c83a5a8abc660bbe1676b12377649972141aee14bb0e6c5d376486b', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119617, hash: 'e94dd4946c1ab14f32b14621a004ad93b0c79beba55eb9cd9daa1ef333071bac', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103952, hash: '1427c7473c51bfb13b30535b99e456749ec416ced10e6269733d3dd1c1f0413d', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108014, hash: 'ee1f8a02891b53c10ea733d9c372b25302cec188338188efe7cae59047fae2bb', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118848, hash: 'b06b0b33ee58fb21fa9584614cb80b781e2cb31443489cf3f19171ffde611b17', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112476, hash: '44ea90adad58e6b7753fd8a07853cfae531f388dc85270e2a126393188f22181', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 135756, hash: '7c5b3e97a00531fb02568b08baded8babd5715c3df407156165b0d36e0f8cf37', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 137722, hash: 'efb8fd00a349b96eff13dd0a2189f323c2f14c1b06d9499b673512c24ce974cb', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 135206, hash: 'd1fb7a22699cfb6b5c2f69bd9a3aa25e3dce99d4c50a74044b82da4375efc39d', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 135873, hash: '1ce55d858d7ba95e4bd5c2c8fa22897b25c537808870dd949392ec7ce036f2ba', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 140769, hash: '69d1310cc0ad92ca68cf2f71e9fe85ada50f3e83e9054a3af7111e2696336009', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
