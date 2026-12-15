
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
      "chunk-B4PxWe3R.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-B-hr05UP.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B-hr05UP.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CYNFQPTa.js",
      "chunk-CBHMFYdP.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3lTQDpI.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSeabCVW.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-N-qVW_ba.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bo5tIhDH.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-1jroS7mx.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CZRSfKsI.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CHZfa3VG.js",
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
      "chunk-G6EpjsMN.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-G6EpjsMN.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-G6EpjsMN.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-G6EpjsMN.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-G6EpjsMN.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-G6EpjsMN.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-G6EpjsMN.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CB_cwxHx.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CB_cwxHx.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CB_cwxHx.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CB_cwxHx.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CB_cwxHx.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CB_cwxHx.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BDYkzE3V.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CB_cwxHx.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BDYkzE3V.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C6ZjwzEr.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js",
      "chunk-Dl0ZF92Q.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CMaG00VZ.js",
      "chunk-CBHMFYdP.js",
      "chunk-D0_zhxA7.js",
      "chunk-zD-AOLTd.js",
      "chunk-Hnb_DAQG.js"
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
    'index.csr.html': {size: 16302, hash: '04504cf5d72a344116b838aff14fc2c3986246dd0e44f98877cb27eed7f43528', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'edfbbc258c19cef1e151fce5c7d49143d6c3d7fd3b635b80e7da532e80d52c6e', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: '602b7b3812d70739bdcbfea06ccc22bddceb7e050d5bfc34e0fe006bfb23808c', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82667, hash: '7d3136c3991ad338565679e3271e1a5075db9819965618e397d054f64305c9e6', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85982, hash: '04fb57ec02dba178f1a30c500abb1d7a25a27799f0239c93c292cf02014e9669', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84488, hash: 'e1ee7fbe43cd52b197a7e475e499d24003936b8b0b26dd4f9b02e5ffa6a98536', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90542, hash: '329480b1590a2d36f62b8cb07df91815e38a984c98412c3b78ae87c7670b8905', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '2552d74cf217ba4dd6c43c518134789b3ec20918fbe28e2b3e12819eb658f6dc', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '88201ba2dde8c2e4c7cf095cda6e3586e9b090f95dced1a74ffbc579503679bb', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '83075216207bd285aaf2ff336077c0aae4404efce00c40da5fd3cf71bfc3e7e4', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '8e6d37c8ec24494fcf7d6302853e0ee964296b31b9541516e65e00fffa26f204', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '4706c0f7fbaeb65e19b0a4baa4c02899ed2e5ce479830a545c78701abb866518', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'ec0c5981586c4877658474cbf803a68b277018bdd6d7055538b6f957cc98b078', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '08af461b8b56ce0a9a66755e35ee132eabf6bb11c48ced611990882c9d4b1e42', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: 'd158b8c4b92e99d88c00d88fc0ad99fe2b223de5ea90b16a63f896e5f9183df7', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '45105290bfb9a56e32c7dc32531ef99cdcab2c0866a3ced5b9fadc0adf47cc03', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '19216652dac535b3f6036b3eeb911fd6f0de0ddd2d0513ff4b23e689b776df01', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '931504fbd470f73f87f47fe0f99db67f86572391b7cda221445fb3564ceb2520', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '796a226e34e78f2cbb04f6d46765c5c8991d8a69ae2ebd35fc1407b782d93950', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '7b1b99f0ed4e7f15bfdba0276aef20002d5990346b4bed637ca70863ffc4d451', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '1a726d8c73f670fc9a519a79f2ca9d21f05167436d2551fcc237391421d0d821', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '4412bb5d21c875255ba2f1da5193188059298cf1b3a9412986d50b38f594997b', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '4666b1e5e2d6b26c823716f96b80ba88644690dd5d4e005d092ebe5ecfeee4a6', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '8a75af23bf49c529971b201cd6c372bc4f7907e74bdbada861795dcc7a09be60', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'b05d6902180cbb73bd79bd68f8d33ac64dcfc16ac38978416a583b3695e950ae', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116286, hash: '6e5766a4c010fb5a1b176a35a94b8b4b74661f3a4a96c973c51ba1b6a132bfa8', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116080, hash: '20c2e8a8e0f48c582189671c6b64a196329c67dbd119b883f467ed9e9e02c316', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 144629, hash: 'eba5c6543d2ee56272a6d3a346795dbb3fcbf7d1859c02f3eebfa8ff1aed16a6', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 143993, hash: 'a7fa2d751f642f3b5df0791887a7e1bf381a8188eefcbbcef243917040b920ae', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 141602, hash: 'b227683c924a9893934027f216f750e0c7864006420c122d54eef2ee4ec6986d', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 142223, hash: 'd03b403644e4f46130ae66349b51ec037f6ec60927f59c5beb38122b7511f913', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 137837, hash: 'ba2095ee62a8ee9cf4c01746601de83980f5fb4b59d6d668175a68875585964a', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '0396a59d3a4656840b886e5adf8b9e64b10f335ca876c8de96c26bd6989eaf5a', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '6b10231af1e65b6a12821d61f2f7d90037c926dd3a9a8d8ab6cc4dcb75cb0ae0', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: 'b141eb22359121c5a9008ecde39b35ffb8f6923e1537ee8c3110f970a518d80d', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: 'ed7a0fed698070c300e9fefa65b9c53df3a95582e1ef8762196ae14674361514', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '10d729f5fb222e2b67f742c2eeb1c4193471371cb82f42c1fdf2d20cf7a0ec79', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88531, hash: '920b427bfb1b43ce80da722225ac75044e7c97ca7a229393f3ad418c6edb4af6', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82937, hash: '789a42fe23ba7989ce5695f45c86761d4c0db8e7ec57340a2c823f1045257449', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104999, hash: 'fe625c3b7fb6c8a10142eea0e44dcb1ecfb94758ae06d346f6c1a6aeafd6250c', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94989, hash: 'b984d50f2d585834100f2172a8411a556f8f566758adf714c47e03c6a021a80a', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94910, hash: 'ef16cecc2bc1d686c5e368ab42516d47c3bc1f2c1fb31d3400abc596e931e5a5', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 137868, hash: '4c035d4ed410308d32a65488f93c2f57ba149a1a7c85ee01c3411060f98ef5cd', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: '30c8538cd650a2533b81793e29c5a476797fc355a7d1384966e824a9abb4396d', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: 'bf5b84254040351de64c6cb0a16b5187eca33f83268ef3c061c8998fbfb1ea4e', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '90fbeddcdaf263b2f4d057d242f3ed1d43315159afcb98714dbd8586997dcd54', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '3845557b7b79f1d751602607e63216d52bdfc7d766c5cc06ce018749f5c95d20', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119648, hash: '33a92de552426df20387adf6c76e14ac38ba8eca0e976f7d03eaa18a346161c7', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104125, hash: 'c6bcc55c44b62d3f08eddc04e91284aaf47b14b5e6e2521b71d2a0a74011b87a', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108139, hash: 'f2f756e391eeab79b5aac218fa722068e957fb9c1abb9c3c7337f99a3adc8f8f', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118893, hash: '1facd13542786cb3ad4b890be02ddfcb649000c4b93fef9ae9556af635cec0d9', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112614, hash: '1af4799be81974d496bf24e676c80e67cd99c71eb96099450f69d16f38d80623', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 139096, hash: 'e5c38ef53451f97eda8f4e5c0744cbe9ad80d0a85b377744cb2d31d0653afc20', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 141057, hash: '855240bf148d054ee0a406fc544010fd85a82e88bbca74cb00b11871c679389f', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 138565, hash: '480a16ebcba8ecc128df74ed0a020ced131d29d248b6686a19d29bd8b88b56a6', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 139217, hash: '7dad6588de29b0506b83bc6fdc29d51879986cb30f69ff68dd857b2ecd906fc8', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 144112, hash: '9d86b3a0acb1c9a73b5cbdef4016c1a079adc9bed1bca4bf14c824c771fc1afd', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
