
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
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 141187, hash: 'a27883b245bf8c291e7e9b417f7bb8a29e4a98472fbb997469bf803c0f3af99e', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 140551, hash: '18ac46f8f2e758b830908821fe61ff144bbfbbb3468d406c4f200d14f21f0f9c', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 138160, hash: 'd457f3606959b048e330fd881094afc5d44bff0d62ba2357cd251dc688263103', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 138781, hash: '4fc8959a34e2e6a100f2aca1abb24276b0ddaded68799eca661dcf6e69ebdcea', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 134399, hash: '143bd52433c8db96bc8018710b3bfb932757ecb53d3d5c0d831b4badbe73edd1', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81741, hash: 'd0f5ef63bce69ffc563ae11b0fe598759a95bec65c810dd9d23e55bbc6e62472', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82356, hash: '14ea56df967ae27abba363cb873b67532ca2d97f702baa3740c265c7b2971a5a', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85671, hash: '0882fd83b13c57cfa8bb06199cfee9c5c305240cf90a2d4cbb38dc364fc46344', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84177, hash: '52b55a8a1153496968b625f0e3605ee8661eaf2176a825e31192113e0a3ec692', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90231, hash: 'e004c32ae65ab477329d11db336f38c6d6fcdffebe48e31e0a45bd7eed79bd3f', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113606, hash: 'caa512b34f54a3aa825ddac2a31cfac8c03b8c594443557f9cebc92ee89ac23e', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104348, hash: 'd21d94aaff63b1f83dd39aebda563c735014bf6008de4a25054242c3f9659a51', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107135, hash: 'f2cc1137960db01d670009d2595632524b1ad791fbbf8352cb418d680e976c8f', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115970, hash: 'f10a4cf8d193cc0d544fabc2687fab81c16e1c0b103222c149fe4d92968ee75d', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115759, hash: '8d1d167647c033db8dbcc6e1e67fc240ee8d6b4fb39c15572567844a4af8c98c', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68310, hash: 'eba9c9e4d711ed5ab3ea849293d2d9f2f7d84408944f9e6b6651be016229b502', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67600, hash: '57c31fcc1e33dc0d23efc851121d64ef859ca754a6f0c4c7fea6c6e9031cdc08', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78033, hash: '3e30251cfbb6336f2689aadb373870f5332fb24b2bbb26b582d5d6b9a768c5ac', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76772, hash: '651753a2da32ea00e41b4fc00f4664f796cad8717cb2d8cfa703eff39cc9477f', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83446, hash: '148fe14075a8ba9990c8749a2b4f21537d502b192eabb1438f719665da1ff383', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88104, hash: 'a7ebf7d1bbbd613422ad5bee2628af7ad82240cbe63850701443a7ef29602175', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87881, hash: '6ebee4fc1d2f1f17afd6662a46ac87abcc7f8f19305c9289b69c06ed22a61407', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70637, hash: '1e2a0296dc33da16be06c20ac1e3e354396516c0fd063ff4bd9708f529a6d41f', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96692, hash: 'dd95cf1cfe7fbde83ad701a2af39c216638df9f630cd11739be29bb9465e26f7', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70120, hash: 'c63c2c963a6064d09d677bdbff5ae003b871a362147e57a855b26e9642086b34', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 134421, hash: '1f0c27f73f1c9a4a6fc5c7153ce538051c08aa1db27c8bace3fb88f0e3856c7e', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95128, hash: '95bb0cfc9f9a7a8bb4870753f33ef6ab80b0b474aa1ce4953976205b4de1b4e2', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107837, hash: 'c16ee9076b1a65f8348b6decc9bd0dd39c0d1f306adff4e73d0a6ef3dfd8d8ca', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95341, hash: 'dd804abd09e03d199ef15a2015ab0bddd8e95ddc49cf6681c727a5dc6a6039a5', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94515, hash: '8ec7371d3675f6388063d365bdf748c243eeb26319617f3e945ae2ee68f0f4d8', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88242, hash: '42a86f1503cc918ea34fe4fab01a0126aba1929f6316b6e63fb0df54c0413636', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82645, hash: 'f6e0236dff8435a2e9a9ce30244aaadb62d0318ce8c94a79052503adb52931f6', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104693, hash: '278531611d34c1e64604f13bc682f28c5b51f7352a32a48ee21867bf38a6e942', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94682, hash: '8737c4d47ca4e46120295bd403d5858b0f2c12deace98d731d6cdc03e0ab815d', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94603, hash: '127784f019e55321ef0f768e267074a87018fc57f3aa0586e245ea51468e1259', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119315, hash: '179734058ec4184149c417c61732c31a284da5fcad5ac1812a45ad9ea81b7161', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103792, hash: '1abd30f6840ce2683da6d59b0b86792e8ee260983b7df4b4c980c72321c2b971', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107802, hash: 'e566d777e619a8094caa206cd9fe41118afc23b3bb5c0a9778e2fcf77007b33f', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118562, hash: '6b7c2a9e6fcd8e8a1759d4dfe93e1521bfdc492c64a267da380d4065b214037f', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112275, hash: 'f8ba93b6edd69407212eba1d6cbc76291ada2049d232a21670bad0cd6fb85a9b', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 135756, hash: '9d0dbcad9ea5f037d70fd2915fd05324236d3b02063b8a5bf09de4ad6d0b8f65', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 137722, hash: '4d15868b0a65b1fa2cf8ae6b99509e821a797d09b4e5ffbf7a073013caa3988e', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 135206, hash: '0b08b9f186e4fd2b9afd9e9856f7bb21b1b4a9475a90f7687d1334169d79919d', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 135873, hash: '9c7f1e4b99978553c1a8cd372f64ed0eae08461744f9cb337d3f5eaa6eeb33f8', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 140769, hash: 'a65348a962fa96c24bb3b831c046c0d0173ff27bea358d7883ef0325ee41af28', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
