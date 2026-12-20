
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
      "chunk-DVOZq8J3.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-GqgzzLeF.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-GqgzzLeF.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CLsUBXG1.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DFZy4iaf.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CqIkuHfp.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CwIbU5Dv.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzI1xojQ.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cz3DMPkg.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BCGt0VsM.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BCSwxZ5Q.js",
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
      "chunk-BbQZEHX_.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbQZEHX_.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbQZEHX_.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbQZEHX_.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbQZEHX_.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbQZEHX_.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbQZEHX_.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_BLtRT7.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_BLtRT7.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_BLtRT7.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B_BLtRT7.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_BLtRT7.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_BLtRT7.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUtwfVyj.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_BLtRT7.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUtwfVyj.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-TwD2zNC0.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-gXpC4XQT.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3yn1efzi.js",
      "chunk-8thjW1VI.js",
      "chunk-BJDW5k52.js",
      "chunk-D_aM5b7g.js",
      "chunk-CdcQCdSh.js"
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
      "chunk-p3Na_f8w.js"
    ],
    "route": "/404"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 16302, hash: '7bf4e31dbce4f7bf2fd747642baa63c9f92f5511480a72fb7a221b954edf31ca', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '00982fb54a5c2749b339b1f66f7e02072388e2f8fbd9a92db968cf8f9b0ccc08', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'fe67a7a17515902d0d62c7f8dbb0c08efce47bf2feedeadbdb080dab17e75b7f', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '5309463f361a1ac6df8cf5113799f28fe32af76385fefef10818b49adc17358b', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '0a4912ef6504c8799805afecbaec943095019b50f1dcd853c362cd1aaa0246e5', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '117b625f201a4f631178f7478fcba8f985d1faae073f61bdc0abb4a9d000e435', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'dc1cacaae844bd8e912fdaee9d3b09deadc757819f88f633fdb6ac8f8b1c35d3', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '13fa608fae4192d1fe2b69109349b9848ff222cc087ee70cd5562851b8d59bd6', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: 'ba0bc0509bc7cae383aaed5f50d9c0bcf0c5993d5c8a65f991f403ab57ea2348', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'cf5c801f1889061eb7679716747d931722f3106533cb47e43882d20d0acbe110', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '5f9f683d381d6c50801639123fad3e7c9f8fa483e491379d762ca71ecea99281', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '47b13c35b802d5673102b76612e95d8a6ecdfd48eb2b38fff18c8f17b987b980', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: '40ada4a255661b2ed444d5ac90766a23b8747b30e5319f628d244aa837a5cffb', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: '6bcbb0d6a8890850f9ff939e4fbd18d4f433e797cd73b635e2f5d71ce22fd135', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '6cd733928ddc2369bd55614796b21e2caa055fe5d2caf8adf76322581ae4923e', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: 'ba89265dc3c3d19972a868a753a8efcba187c945a60d2753cdf7d62db5e8defc', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: '7e923d5d1fc825d2fe3c9cc1539d76c834ad10ae3f780aac495e4dc97f7d621f', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '40f042ef98305cb9887fd0e71713f366a80b8c1293116eb4ca5c9b4ef0dc8284', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: 'ffce9b50346040e6c4311e9a730a066694bbb29f925f237383762aba3f7da9be', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '255495d46d32f8e012cf8f1246d425b74b2490fb3dbbaee83a37c44a075515cc', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'ddfec762c14cd178c294ddbe8fcc404e2b8c2bbeeb19d365d05cf89f1c1725e8', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'd8a219059607f4bc4d0fdd27dae17ecb34ac8e4db558fb9760a528e5cf437005', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: 'e3ed4cebf21ee3ea4c4687bb195668e8dfb898331327a22174456cf53eb1cbe4', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: 'c5ddda45b77dbe77cd65139d285418fd34620c0e0933f17bd73e007afb2ff845', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '2201f302feffd7873dd2863f95d404c021215138ae61d4cd0294340c3b57f92f', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116286, hash: 'ab020a842a3d07ae64a8f5ee37448400a1eb35d0a316a476888027f0e5b50811', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116080, hash: '36d02615e7b11beddb2aa7433dd5859da2d3437a0f900058530a18acaaabdd75', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: 'e785dce121286da07222261f05eb222f6d5d8a3de429ff3a1e555e2b530bce28', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: '308c1449dd60bd0c1d76c71c2c2291e367ad2553538600e51073eeb41fc95619', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: 'f2ba44050853ef39a0c23e66c3ff968e8a85f1ea8b7b9f9be1f4c0b9dfdc5799', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: 'ed68a49608261c10c9a89a628d71aae9a341f0f3b5aa9125a21df8e0af50c9a6', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: 'bae5ec35d5598d7452fb1023faa58d75fe20823f84b2025bcbdd5f2e7eb026ff', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: 'cb2e8f18929eee51ea144642f98071f754d98ecc77be367170c1ebeb1219fbda', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '990f585a127bb5caee08f5ab11a7f72f01a81cc0831615ab7a7cefbcc0aad87b', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: '64fa7f6d1a53489ab4ffb490c64eae6f9c9cda6e243afe28b0851ab9130caa91', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '2ee24f14b0ea2bbbc4908fb67280398de69f63ee500331b806a9ab27bcae5ef2', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '96f02e82012c0b60f2b5973c881322c4dfce4874612c601ebe2a6cca0c288bdf', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140638, hash: '6320b1775c603119048cefb438f9be74c7e78513aec3421f713b7cb7313ce06f', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: '064956a86036606567964653707cb68921a42521a262119cd2db3ffa58d03e74', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: 'ad1c7a2cf8ca3e4f5861c65e9c7e5f2c7ce8facae91bbdc107e777942ec96cb6', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '0b37e2af13c9f452ef67c8a60a6c4da5da489be6c0863d30ceffeccbb6363054', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '3ca5323a7451607dc3eaf166cd188517691e96db788513e1f9770c3cf246a11c', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96884, hash: '69c164732fc9dd6b6eff8558416972d6379fb59ffa7cc57b29dd347388a18000', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89239, hash: '1c27d8e99452b842e40fd8cf363d77acc9001575c9f5623860f1d80c97ee7f13', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: 'bd120519331ce5d0b76d85bdc5629d5fbd53a67c0f3b48e415fdfac32ce3a8a1', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '030fca7c68c1dcb17739a930c53221df8213ef010f2616e8d9f4bb72efb6c253', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '434585d9340fe6af2c99820bbeb4c49f633e3a9c326a877934e0a127faff2624', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119659, hash: 'f4687fd5bff2f45d64a31ba63a03f8701ddd533bab833db171da3909bf73bb64', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104129, hash: '2a9a8612f44cbdaf09c0d744938443fdaeb94168c127cc24fa9112059fa28b2a', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108145, hash: 'ed81f66f29534f016270af0e4c5dc7a8fa3e90bb94a1a1beae2afbf60cbece31', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118907, hash: '38ffb28820645e54810bbd31c518b5f324d9c2773010adc151406b0e2e574942', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112616, hash: '526236e090b4a6112ae2351548a6a2944937599a612cd54a611dd0f9012688d9', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144617, hash: 'eb43ea07c4226924ec7bf2e9d3b79dc1d54bb0b58389b950b5b1434998bab1e9', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143939, hash: '1487c678f5b911e0c920c84ed74b0b14d145dc793daa7e0adf6e7622235eefe1', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144211, hash: 'ac4d7aaa353275c94cefd66aecbae516756190c140c2b63a9c9aec15212e7f1c', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146223, hash: '7e07f587467f429e7aaefa69a67e4fda134cbbac69eb08c21811149a965f7f99', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149114, hash: 'e261b80d04c130594fa3b9f850ccda0b1261cea785bab7d47dd82cec734ae9a7', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
