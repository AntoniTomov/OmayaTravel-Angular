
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
      "chunk-NkFAx8TK.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-D7J9mjVU.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7J9mjVU.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-jIZwLJu6.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrokwhWM.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ksEXNJ4Z.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk--g6bOoei.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6NQMEHN.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DpHXRAK2.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dw17qbPK.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0XOM64I.js",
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
      "chunk-CJUGHx_g.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CJUGHx_g.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CJUGHx_g.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CJUGHx_g.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CJUGHx_g.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CJUGHx_g.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CJUGHx_g.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BSF4Vru5.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BSF4Vru5.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BSF4Vru5.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BSF4Vru5.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BSF4Vru5.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BSF4Vru5.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C7NBZ2Vb.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BSF4Vru5.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C7NBZ2Vb.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CiHomL2N.js",
      "chunk-D0gkjXEF.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CDy50bzz.js",
      "chunk-D0_zhxA7.js",
      "chunk-DkdXLdDR.js",
      "chunk-dCJLypsk.js",
      "chunk-C7E_dnD_.js"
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
    'index.csr.html': {size: 16302, hash: '2d9b9e6a17cec637281166ad05adc112d9878e3a6dd8d4af9aa270fb6834d5c1', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '8947c73df28ecdf025179245da1436e3420acc2ea411d5f70286168f2b0eac0e', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: '917d6c39fc370c2ed251f3935fa0861b416cdd36e9976ad4d27bdf885ac54589', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '4d8b071b2562d27c1615ac151fbaa4740930ce515ebf104f0645d5cbde1c5de1', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '6b8f0ccefcf1b5687361277fddbd825da6d6695125357d8892a58034aceff629', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '540b5e23fae010b5fc019aa6941873c445b7d5f552f6394f0b2d24f8e48c2477', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '841628ab06d41f35c06d29b9eedc27ecac4a6f62c21e280ec0eac0c842975f37', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: 'a5ed0e0bb288068a67387925f3994cb1b43c86a45a7dfd85b876c316b9a7be0e', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 85030, hash: '5914014eb525cb74422436d6031c6d1f346cb15f7b5ca4250701b64704c8711f', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85982, hash: '469a5ee03dd5cda2f07d1cfd8a5fdc386230d7e89c9acaf8a13f8ec96f10bc83', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 86989, hash: '6e6b15119a7bed9ab076bdd21c856f127b76f448339f89b920ee01c06c91d469', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 93484, hash: '6da49a11944dad06fc16513e194d6f448b7203dd7059348181ea07e2d6ae5d72', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: 'da8243d84fa15ecfea36cc385a47deb5779182dd9dfb1666aa4a563409b2eb5c', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '50bf6549d994f27ef741d66141ddf3a3e56d58093a0af352d62631805471b777', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'abc4c9c9238921784865f530f0b2be0bd7277109962ce3ea728dbde4054dd417', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '340ba76bcb080b0af77a81ac6cb6b0303402278dc686338509c0ec735dc0acb7', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'c49a541ddfa20a63258be894622d6d660193761283936a28b5683c07813db61c', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: 'e1af977c79b09e0dedc7cebf2091d4c3e0c0f4ad8cc3ae9c324779ef418721f5', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '9a5c8a3042707f5ee4a500cbfd4c16b6d21e2fa16c858da12111790cbdd9bf51', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '376675f0f580ee32b20ba3015aad759dbdd0a5090e6654f58b427019cceb663b', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'c01a3c840d1a66b54ba2cef8b9cf467a13ff37407d2722c61ddf68b3ede6a4e6', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'cc1709ffcc437627aedfbf8903cd8f967ffede50fa5b7f579100cf87d5bce45e', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: 'ea3b094dec19f89b8e4d4c0be897e526cd796b9e5a0377fdc5016dd2498d7b73', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '39b73733d38f8c98db9ec49ef2a41e6e32499181f658d4a662b22f4801eeeb1c', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '288e77e29a45c58cbc6606fb654bff0564ebbc79bc8ae1db91cd9ef279ed4384', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '2bd4852940479ca2ccd52cd4ddd4e76ec5d0b31e0c2bba63071007f75e1c44cf', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: 'cdd8fe8d48280c517b30fc242badf0b0db8ee8d1d828171120bc8225fce340fc', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 146475, hash: '94a594313d1a3f2f8a2146f542c4032822b7006c3d554f16303857c7092b06f5', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 145839, hash: '2cf24e2a09852c2ac3c4b62117e91b92eff529ebc3fa65d33204b08c9b4ca3da', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 141611, hash: 'fc80301e6b21fe64f85828c3bce4eddb334d8e03e4dd3b3206ad15e52a4ffe13', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 144733, hash: 'c6301c908d574161beefeae0018568730caf12d01071f455b788388a0b3001ac', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 140788, hash: 'a4cda126cfede6d2587ed039f450c7209d3630ce502861e5fc0b14c66162bc52', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '373dbcb00cbb5fb621019407da91fb92671954b17cc981dbd62a6678e4f26f32', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '335760db80436087862e1ffcf536cdd3306b278043ba2c46c7fdd76af9b485f8', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: 'ba497c2528c6486a696f11d38ba03fd72bafa75c9bf31c18360f602bc013f534', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '81aa9a7d7cdbb1f03395397bfd750407b236b814138862b30ecc2e1ad4701462', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '763a989cb291ac0edb3d90ab302bc28a40dc716cbe6f926e56d04ae14a802a0f', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 90390, hash: '7777251430ce31a572b49441e9770811958a18f6aa7730465b5955e2438be330', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82956, hash: 'b9d384d857e807bf8b39edcb51e45f00bcf62ce2d0a25c5b61f3465b2ff18a8b', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '109ce33ca8b6705589582c88c44d30f55ddc6a50d11c548d73de3fce6950fdd8', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: 'e2bf9734bdf032bd350ee98cb0464f5a4e46c8cb08171e8a1c61ffeb67ad0bb1', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '5ebc45e1e0bcc77b98894d63f8818607302391f509af0d7d756980d2ef30d14c', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 137829, hash: '3e21eb53b579811cc34d34eea80c75ed258bdbdfa4a36573e799887368dca856', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: 'c3a27a4a4c377d0d540029a2bda44b9b08717704563e01b5228596193078209e', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: 'ec763d393cc85d1eb0a60f26a5b7e9f3b763c021d4c20d935312197e27ac4ff4', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '6ca243580b3c6704ce7c8f93cc7a316df1fdb11a0abdc16adca982b171821e81', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: 'c20b73137e565232e63d8b3c8f5b589172f931c414e8c54e57598001cf65b6fb', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119888, hash: 'e6c3f4f4b3254df6ef8f8b2cd59b7ed33ea1acc9428990b2f3512be379e1cb32', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104236, hash: '99e3ce46e12ac8ed717f9620d73262f6fb5612b5b5a33dd1f07931f6325d1929', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108292, hash: '0349d5f8987e25734d58ba6ce1c16aa25adf94ae87cc5e5f41b86335f3068b1f', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119119, hash: '0787cf3bec4e22f7885bba9d1a831a5df0190f21c339e4e7e7190a499a66be69', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112754, hash: '4531ab84991503cbd4be22e705c0f903b8452ca1508b4544ffd1ac2e7df22bd2', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 141468, hash: '7994ed33c9e1af796e2b8f9d855601389c78a906c4a9249b3bd12978c572097e', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 141066, hash: 'c7b48531adca6300b6f923db189e1816bc51d2d9922cf6e659b336541f159856', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 141075, hash: 'ea4290be7284badf5cbe1a82ba420d28c7f442de1eeab744796673361a5e652c', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 142168, hash: 'f2cf10e532e230d589e71f4413c7448f9b6807017052bb04991004af6d2a7d78', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 145958, hash: 'c783d267c38fe94ef45e655dd87d39b4efb5fed86aa24f8903d869ef9a0835ce', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
