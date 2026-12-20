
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
    'destinations/index.html': {size: 85506, hash: '40ada4a255661b2ed444d5ac90766a23b8747b30e5319f628d244aa837a5cffb', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: '6bcbb0d6a8890850f9ff939e4fbd18d4f433e797cd73b635e2f5d71ce22fd135', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '6cd733928ddc2369bd55614796b21e2caa055fe5d2caf8adf76322581ae4923e', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: 'ba89265dc3c3d19972a868a753a8efcba187c945a60d2753cdf7d62db5e8defc', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: '7e923d5d1fc825d2fe3c9cc1539d76c834ad10ae3f780aac495e4dc97f7d621f', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '13fa608fae4192d1fe2b69109349b9848ff222cc087ee70cd5562851b8d59bd6', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: 'ba0bc0509bc7cae383aaed5f50d9c0bcf0c5993d5c8a65f991f403ab57ea2348', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'cf5c801f1889061eb7679716747d931722f3106533cb47e43882d20d0acbe110', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '5f9f683d381d6c50801639123fad3e7c9f8fa483e491379d762ca71ecea99281', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '47b13c35b802d5673102b76612e95d8a6ecdfd48eb2b38fff18c8f17b987b980', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '5f8df31af5197446548da108cc1771f1aa1af5dd59f2a366c54855463d999012', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '79499b12217b1c64ab92d66bc49ee3cba54d03ffafe8aae771941ad239adca31', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'fded6db95d9707c492d161eaaf51a1670f917ce274bbc4da5fbcdd3cebbf2b58', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'ddc8f75a2f214eb81dcf0fab34c34e4729b4522116d3bafbbc835d1354c1e713', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '4efc81a8a35d8629fcdcbb2fc76ccc30b5de6032c0d9518612c61fa63a53cade', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '377cb0059cbfa5f00c7f37e2a653c7206ca3ae77e56d099834580edb263e4988', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: 'a3787fbe39c489370442f3f144029cc9247f458f34960126164b1c2bf3c67a6b', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '2a31310f63873e8870e2d1cf55f95b87a16b95366ddc6a062aa99630f181589b', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '4a71d7d06e4d3dc5e47afa564f251f0cc5d1dcb0179b99c5aa180523f5677f76', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'ec0e9cb392e3719b9b7417b48a04a58e0bf83d58c0f6e98f8444f1e13c21ccc8', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: 'e785dce121286da07222261f05eb222f6d5d8a3de429ff3a1e555e2b530bce28', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: '308c1449dd60bd0c1d76c71c2c2291e367ad2553538600e51073eeb41fc95619', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: 'f2ba44050853ef39a0c23e66c3ff968e8a85f1ea8b7b9f9be1f4c0b9dfdc5799', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: 'ed68a49608261c10c9a89a628d71aae9a341f0f3b5aa9125a21df8e0af50c9a6', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: 'bae5ec35d5598d7452fb1023faa58d75fe20823f84b2025bcbdd5f2e7eb026ff', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '5317deee450f06dd7a12a91ee103f89505b9d5abea7b2642aab9cae075b3c4ba', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '93b79e6a6de4783bb6963ab0e74ff65f1611e8bf585701e0d464d97b5a471440', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70952, hash: '509484b632383edf6ead01422e1b19a6a8786034b82aa095d5e64f568f6117bc', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97008, hash: 'ac73c84c32ab6d7aa83364a01d368654af0caf1aff1859f02b2f68ffc9fe0d76', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70432, hash: '5425602a3f3706b0eb5c8cf5be88773926f3ced8da3d128550fbd59a99a9b0f9', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96884, hash: '69c164732fc9dd6b6eff8558416972d6379fb59ffa7cc57b29dd347388a18000', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89239, hash: '1c27d8e99452b842e40fd8cf363d77acc9001575c9f5623860f1d80c97ee7f13', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: 'bd120519331ce5d0b76d85bdc5629d5fbd53a67c0f3b48e415fdfac32ce3a8a1', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '030fca7c68c1dcb17739a930c53221df8213ef010f2616e8d9f4bb72efb6c253', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '434585d9340fe6af2c99820bbeb4c49f633e3a9c326a877934e0a127faff2624', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140601, hash: 'f157dae72fa93c42bf3c380398c6282bb5cb078e46c8b54c7f4c608931182865', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: 'bc4e636656495283aa245ee3f8fdeb7649162df2de7db8801c834715a97126b6', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '46897e4ebba452c991b8b88c2d942602057f8e8d32f19b33fda5d14e374b88ec', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: 'af9c742aca6de6cec770e7a6acb947119c6351b5d25dd460b62049d81d4ee259', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: '43ea29c731fffebe1cf44a454ec1bcb0808a278a2e9d9c90891cab871a9eea5b', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119626, hash: '920435d269896a8b7b83f948965e5aa449aab434cf44fabc4a829eda63f15c50', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104105, hash: '7e9c212f7ee62d9a150a34a5de0b4044cf84ac4230e7bbac2766fde5cd8f1fd8', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108115, hash: 'a60d638d8c680ec8a7ad8a5251b631f90a56a92aee13e02d94065c927eba1d6e', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118873, hash: '74118cacdc0e681faa12f776ef9c1bc8a3caf5ab7c82351d8cb72c684ab5486e', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112590, hash: '3899e224fe9118d068803b50935f1cbffbb8d3003b69051805ffd99160137cb4', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144514, hash: 'd2ac5dc7d2cd2dfe99cce5da8f06e0bda10a3794d51c8df6c43053c5f4c94f6a', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143838, hash: 'bfc20de59ff05f32c24e3c26bae811c9cdaa04eaa8fb262598ac64737441fc23', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144127, hash: 'c07bccd6352667c5ef9ffae01f887933fcf89b692a1fb3d651aff454551819e2', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146128, hash: 'e8c040af75e97f25cb5c0ff7f6d787f208af3c5a2744f1ba6a4fa4f6e5a8e96e', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149014, hash: 'c2a4089643d9f08b0b28e9f37f3fa866fc582c29496f54ae0fc8ace2f63d49bb', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
