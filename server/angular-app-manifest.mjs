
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
      "chunk-BI3zHuUJ.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-D3YVKSwg.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D3YVKSwg.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUQTYo2J.js",
      "chunk-CqyzBAbd.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPAS2mKu.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BZaULcH5.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DyLBeQAy.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D2zbwauS.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C_I0R6yg.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D3bFxTBw.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzdJ59i7.js",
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
      "chunk-XCwFwu23.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-XCwFwu23.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-XCwFwu23.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-XCwFwu23.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-XCwFwu23.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-XCwFwu23.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-XCwFwu23.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWgb255Z.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWgb255Z.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWgb255Z.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWgb255Z.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWgb255Z.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B83Xak0I.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWgb255Z.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B83Xak0I.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CPT7ZYb2.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-v4yOMzUU.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CSIQ66rt.js",
      "chunk-DfSst0BG.js",
      "chunk--Fq-DTJQ.js",
      "chunk-CqyzBAbd.js",
      "chunk-Dsm2Tpmi.js"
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
      "chunk-DHDrso3y.js"
    ],
    "route": "/404"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 16193, hash: '0049946ca069d1ba5cf9a93ebee4d66088e7aa4587873d19b75fb560012bab5a', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '022e00eb2068e4a9400e44066ac2a7da2f3c32b32a3aaa632b0bdfc949ed2569', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 111552, hash: '65a50447c865f8d3252a1619b248539ff7dd9c0b20b5606633b37b8a468f8dcc', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80100, hash: '87e782ff4338e2ff9e6a972b9bde1297c41b779dae43b44392fbfa907650fc27', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99539, hash: 'edd91384a91ddff7e2672fd047e4c20101f28e4fac04c3929d2610683c52cf6c', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67383, hash: 'e0cb659030248fa9de9eeb14a6984ce32fee30b8de2780af2a37df14ffeb3972', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 81558, hash: '7bd8650ffcc99ee4ade8c11a2c419fa16acf9738bd1f9c7f7fadb71b2eb9dca1', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77257, hash: '6fff235a6beadf175ee9bc1a0db9e59a8c8652bc63573e25a04322f118f62fea', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76680, hash: 'f00eeb76a6f4571f9accfaf72b1922083fa44a1a1630af394ca0411f34a2fb73', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74598, hash: 'ebf8d4df9070e69eba0ed9e65f6936d66458d520ed24279c8727938c2e2e2d15', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67353, hash: 'a26039877a120d71c4c8d3174fb85cd33fe4fb2526177e38dcaba4d745de0d54', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80462, hash: '9ab61d104ac3534385e9c8bdb445be1842ddbeaa579df44b760a64b14f0d1cf2', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81618, hash: '5592019a80e3d645ecefa77b7f29aa96ebe5b58a7e1ea4f5539961fb29ebdb96', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82243, hash: 'cca3d4bd21bf67304ada211e330216755e9022389b063fbe203453367de980ba', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85548, hash: 'e05c1db6e8db5a6edfe5b0d7c2ec8591bc2f37900d5d24440b2655c3b2538fac', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84054, hash: '84c82667aa6171978a8f276ea5b0f4068e7ecf49e9527dd26a58f6380ffb1768', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90108, hash: '923d9329a829751bc5aeb1bfa9bc33085f51459b74435b1e2154683260427dfc', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68183, hash: '68dfd72b2d5f97c79c695a4161a51c53b7543d7c0baa7ced9b077d155b267a37', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67405, hash: 'c036d19262ef7d1b0b52206d37757e647aa6e19bfda5195cb0b6009eb301b8fe', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77330, hash: 'a174efdfb38490238427ae98bb31c13b644627d976fd7cce6cb5be3531cee915', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76209, hash: '57a78183e8a21f388bfc4fb46ccb7b6de260fd0f38ed8b085d47412f44bddcd1', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 82475, hash: 'e83a6ae61de886c561ae49fff91b048abefea44e58edfe72a0e85b7221e3100e', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 125143, hash: '6de8ca58f051134c9ce7feb98eb14e694e573f4a814a9d5992212ce24393ade2', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 124486, hash: '9577c7eec86ffd09f31c41e66d8cf1eb8050cad88cf5c373427d935b950c8b52', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 121608, hash: '0d35768622c7da85802b95b0e2f3cbf6bff54512b4b7a67ede352575632cb1c7', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 123161, hash: 'ec90fe9a4e28755d9bb8a7a45dce15d4bfd7333956023dd9f097e29c44b1b160', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 118594, hash: '91bdb4b2b2795fd53732f03a1e72ea792142ee70d796d5387ea3e3f53cba9010', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113483, hash: '9accdbc1ab593c69425da03b7dac8ade0d51aa29eaced4abde3026c703d04869', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104225, hash: '79edcab4aed8e376de4e10d40dce3e798ba4be9bcbb53a06975bede3e6bd243f', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107012, hash: '265c23aa47b11dcd5ab14b3f96493120d98710092a7ade699af70d9535723550', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115839, hash: 'afa514ffae05b830713f99a5dc9d0ffd1fe4715520b7503513cfced6c4641fb5', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115622, hash: 'e19d2ef4204564800132b4e44e431136ff102107ed0c446ea3e212ebb7b7b784', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 87942, hash: '8b6c1372eb2800908021763bd42d9def60497e65c96a42cb7970371fade6cec7', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87719, hash: 'bfe07e4213d0d578a372c40e8377e35acff19932add10c0115fcba41ae0c40bc', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70514, hash: 'd55bfb68ec2d0933bb1033d20fd61ce5f83d9715250f5a0306524450c6263078', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96502, hash: '5f1a91259d4040c44940a577df11ec975ea52e27e0204df1c2d14a122e71a44b', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 69997, hash: 'dcc2789570860c38cf518bcc4c95d5c42d685ad0d8d0ff45848a30a6d6be4ad0', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 118276, hash: '4068610491ad95335a1fe7a4f2b46263e5903f65a7f9d4dcdd503458019bafa6', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95080, hash: '2f8b53f4a226034fc698289d3569fd24e28b864121d16cc97fbc21985cfcf3fe', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107910, hash: 'b3687bc3e66cf276f039438b4e479368bf1eca0dda355e2715bf69d049dc7ca6', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95312, hash: '18589a9b938babdae571eccac3e90f9fd9b94f6344106d87c4ae5960f3f44731', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94467, hash: '78c408f42687151553bf856290a51084118dec5923d30a68ea15ad5eb38ab4a5', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88097, hash: '6d1651ad7e40ec36d671f28bf8b757541f80d06cabb7af74871b4e29e5a12bd0', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82503, hash: 'cd4ad63bab9d3c92da46c59a54b48e4a16b76a1c4ac6789aefa8544d24415dea', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104455, hash: '3c0fbe724b4e71fcd06bdbaa96a00effa4624180bf92606b2f5877ab72d016cc', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94487, hash: '731e551ea88ccf2123cd64ea8a559e758b6efb79f5383382b4a86bb9689e7d01', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94408, hash: '1ddff81bff2bddd0df254279221d0c32c754598fc5551d28c68e6f5321ada8c1', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119198, hash: 'efd2e0f10011e03577fcb3578a666e99a7fd6dfc8ef65e78574fd74f87c070e8', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103677, hash: '063c1d06c0995f9f7aa3a2fe94c02b73cf7cb485fa45a9263d92e30238b456f5', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107687, hash: '2cb6a2ee79ac7c5453217424268a448995a9d5944d431cd1cf1ec285ebc12f24', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118445, hash: '0357555c730e4383f04a95228ed9fdf384e623376290d2f7abf48742fe065868', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112164, hash: '945b22f4a42b84b8289a94e1f47603319a439f7ff1af812f6c9644553a962d12', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 118617, hash: 'd8a204a333dfa09fbcb4b3980eef0c696aecb8e47a6c4a4231cab67632015360', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 121090, hash: '442a78dee090767bb7a825f9668d1b868542327b18d77018178646566c33a91d', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 119502, hash: '30bbeae57363ba96fedee2528170bde0502fdfc8bc079d7a848e106b879076a7', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 118879, hash: '09dffb60b8f53d27353cf3fcc0d510166db8ac37bf6497039c554b24c774f8f4', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 124605, hash: '54fdf67251391015266adff6221797219c37684818fa7cc8f85e5828927d902b', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-FGDQIAWH.css': {size: 14325, hash: 'FcXrRoz6ZUA', text: () => import('./assets-chunks/styles-FGDQIAWH_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
