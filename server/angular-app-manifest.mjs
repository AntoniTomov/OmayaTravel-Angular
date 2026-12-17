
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
      "chunk-COb5NSFj.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-MC512OWZ.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-MC512OWZ.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DgHSeTxx.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BDNcfO8k.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CfwQEd_i.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DjZvEkI2.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CzEaxrFY.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-FBIoBrK6.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BPmH_aMi.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CGW_U30C.js",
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
      "chunk-BRTt8V4n.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BRTt8V4n.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BRTt8V4n.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BRTt8V4n.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BRTt8V4n.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BRTt8V4n.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BRTt8V4n.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D-736WkX.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D-736WkX.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D-736WkX.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D-736WkX.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D-736WkX.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D-736WkX.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DX--bnbV.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D-736WkX.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DX--bnbV.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B7RVjsRt.js",
      "chunk-De-1BHDl.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B4zx-tm6.js",
      "chunk-CbD0ly3l.js",
      "chunk-Co0eE4JA.js",
      "chunk-CtxXQiZA.js",
      "chunk-hbd5qx6C.js"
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
      "chunk-C_N7-8xK.js"
    ],
    "route": "/404"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 16302, hash: 'b7d2024130ec0042c13a0897165da7427f94726988f90705b9d70edfa990db22', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '2a0b61b42bfa1e0fddcf8a964683751551f8ee705071c5ee4e0ac7642353972b', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: '7403f2235fd72434e2996f000a4906231e56645f18e4fd6a06bf54f2d31249a9', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 88074, hash: '4649fd4c3d733b6a2046e73e6d3c06c9bad8f17c7cacf7494c6a93e293134de7', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 88752, hash: '5e5cdc834c54c81eb82fc22bc8150ceb4cfc55aba48589bcb33629b5a3aa94fe', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 90039, hash: '227a0ff34cd75da4f766442a211ac6d5688af7e28c435f8fb544072f36d4d6e9', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 97442, hash: 'a06f9b37e24a6a864bb1aa7504e3c9472ab2251ea580e01eb6cdcd6fa1cac6b3', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: 'c77b486bfc44d1be2c54297dbfd751b165852582c889dad9313d9f4d0a4a946d', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: 'dbbaf9480fd7632e3e0d4891c8bf63158625a798ea3885f66a732f076e2a0f2a', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '2486d8466795eca36fe8bda18f982f847c505f14bc3584735293056fcd467d90', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '4deeab680aae01af49e99600a443694e39d6512f739e438eb3d984e9ce2c1e06', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'cd3fd45fc8731c9c0a196b722ecbf89fab2a1fb57a745e46f8da19deb328afe0', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'c90d3ebe1baa6d1b45baad0428a1339ba8b1cc78a1e4d6165dc37d7c60265d0d', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '956180729b7bccb6d71a796c281171499d83b27c4b34ce107a234ed235547799', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: 'c003a9059e36a37c29110622b238efde2a0a4799d0444eb243007d05e5996d6e', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: 'a19eb6668b08d87160eab306476ca4dc546a36de320512d3ec2abfcc2f9808c2', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '83a796e5e3c968e212f7fd858f2077a93e8483f7036403661c32c74589e260c4', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '888d7d35369de8ab9b1223db15b9246a5b128e30eef59115c5e27f4158389294', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '37450e4969d9dfb50838cd739bb182d6120abdf53757e669704d7409c6a9fbcd', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '2893746e3827dec7b44e09a936e31b06a62b3f2bfc6ad3d42565b5473e554971', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'cc41b1687c705a88e50b410c76cb2fbdcbacdd78635b172ac667e9198a8c6716', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'f9f87b1a264e8ced658ff437a563d951b95af54bd0670f3e4f24827bfdf64c20', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149520, hash: '40ac0036bcdf6b0e6f2201a5fbc1d3e82ec2eeca1fa0f6eb0a76176c62060d61', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148884, hash: '7941e1bad772e1cf32d0cee7370cb3138cc411b0d9bf51ca98b93ea46fb626ef', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144372, hash: 'b245d1fb2fa67d5303197c09d05b41ee270ea4699ee1f77c09e7ff585550c8f2', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147774, hash: 'e4779a607838a71154dff56d2258f0931703319720ff2df19fc5e4426febbd86', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144737, hash: 'b42c2aab788298a2aaf7d8a3c3e2c4031f0f86d103c7694e20e71aecdbd4ad4e', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: 'ef464146841505449feb1e5e340e6510526704419b7ba0172f974f0a23e67905', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '3a1180b501a1a5db15b83bab7a68292a8db2da16e4490ae2b26756830b8060e2', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'f5dfae63429af2fb02c32e25fd9cfdb2fb66a2f0cfa13de17f11b28bbbde722a', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116286, hash: 'b68b682e0edaea1258b3a52dbf68986c1239097dbe50832aaa742d0077255f26', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116080, hash: '1539891d0a2c60a02757961ee2c39914890542c4837ce6b5e64eb988fd30e320', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140549, hash: '3561809cc04c1c0d2452eba4bad3c7e9e6826ff37a221bf38a41678d29b87795', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95512, hash: 'fc10c51926a5687a2a15778daf62778f1ac4f09587d8c29161b42939b1fb3ab0', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108342, hash: '538a989152e59cc8c4b09e69671a79e2f679545b6df03d77c48db929509a51e4', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95744, hash: 'd7e729243fd008d18b72e2e551f43e2327a2b2489e24aed78d7764d3f3517933', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94899, hash: '5dbf8a7968d0ce5f0f00b8efb4ec6f66a2256c88120ca76b9453f1deff755f58', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '25d56de6e18dd89de16ca3235a5de6b0b887f8e3d232ed7f55dc3a1fb62acbad', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '13b620368a3ddd92ef22f1f3d1eef3c0f367871957c05b6f015fd849262fdda8', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: '15b8e26c0a66c086f0815d6ed009b6662ec46dd0674ec11ee6316f7586dae7d6', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '8f147d3e5430cd61cd14d06fb78339a35dd792bf371d3bf65f13d9434074ee55', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '0995f37d91b61284fd56c727f71443b20f749d86d4043db8b9954c2a0a193a64', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 93461, hash: 'f019f64be22a4ac935e9754c968b2672c271a9af7f7fd44cc7d96fc9c1ba992b', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 85736, hash: 'f35e4db33cca2d065cedc806f597d8e9fac2903f328866a41c35298b4248f922', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '0966d80bffb4e89a4d0059da0de1433eafdfc80ecc96ba52f294d287cb165857', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '8b1d67d9a2b098c4f6d4bdc179bdf3a41f12f55b47fb0b34e3d71ef6257c10bb', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '8e09536cb0b962b9ecad3a9544372030d06983053d884d09cefb7d5c22c0341c', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119926, hash: '34316a3f1abfb0cf4ec5fd75effb81151c42cbacd3ad04fc4fa4a6f91e608a88', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104261, hash: '7033b236b9fd0e3a70b440055a5996bd716ec12cbfbd5ceb4ab394a6ad6c466c', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108323, hash: '3d3b666659e65969e6c9cb887655fd4fc19dac881437e65a088e0f7104682978', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119157, hash: 'bef03c62c71279a5b0c8aad4facde89afcd1b5167c7f9c7b61659a715b6b7bab', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112785, hash: '0ab279c2ff0ab1ae1cbc6c10a627b004fb93b5dd7306f74cd87df612796509bd', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144563, hash: 'e4a6e3f0877b1575af64c00e2b24a18289d0f9363a6248503ad706d1bac2aab4', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143899, hash: 'b540de59a635a80f360baf56f75222b86d2d103ee46a008d144c3494b120b140', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144171, hash: 'a1599c784c508e81d9e24db24e16e6689fb2efe931c6973c6032eef6b1b56aba', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146183, hash: '09a0024e4a344d083b5a91ab70c0e427555b99d0851f7be0b11f2882b47d85a5', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149073, hash: '0b7fba6def189db5ea227d447dc025260ff8abd621222bb8a0bae0d94bc0d8b1', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
