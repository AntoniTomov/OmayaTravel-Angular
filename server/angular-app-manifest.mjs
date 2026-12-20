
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
      "chunk-BVcmx5Nz.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-CHr_SXyH.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CHr_SXyH.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CtuzBaS2.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C8o5lgYp.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bhaq_hpm.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D0gsyl8X.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-yQilRfDu.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BpLnRLSF.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4oXrqWE.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cq2MjZXf.js",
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
      "chunk-DFJO6N1S.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DFJO6N1S.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DFJO6N1S.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DFJO6N1S.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DFJO6N1S.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DFJO6N1S.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DFJO6N1S.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmBVcboL.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmBVcboL.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmBVcboL.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BmBVcboL.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmBVcboL.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmBVcboL.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXpWbezw.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BmBVcboL.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXpWbezw.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CO_RKd2I.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-Dd-EpIbH.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Csy7Ms_A.js",
      "chunk-DKdo9QlZ.js",
      "chunk-CoJXCDRG.js",
      "chunk-Ds6rIODU.js",
      "chunk-K7-dn005.js"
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
    'index.csr.html': {size: 16302, hash: '2dbabf4796d68923ed263dd2a39db799d283d2597c86d1e2a625eb8a0f966aeb', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '0d119ef970c5f58bdc179be07757c8a4494b21b6441a99c84e0622346de406db', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'de701b526e1b661082698a12435451a031551727f29cf2afb0ca684d2fdd3fd4', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '5522978ccd0af550d6ba82c1c53184062c022822607409c0a26e6c70607564fb', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '055065591254b03176fa4a93d1ad0a0f4544d9595111c3939d5a39515c5d7bb3', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '2d7b932b0c3f1fd5ad1b7c6e1103da9a2cbf2827e991a8a5daf14950d320988f', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'd65c2c92bd299435c7e080f069cdb709530a137fbb30f1a69e7061fa81348ad9', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: 'b4672e3c1de4bb2383853f6734c37155f4fec60d87fa4e127a3259b777d3ec0d', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: '6d06131593e60ae11ce419ec8018365a0125bc3fefcd7d2afb482fd0134f01ca', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '457f344da07df70c513d5c488cbd306ccef4e7a7c8c3e76f0f6696717e11eda1', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: '60908cf17175caff9e3e0f696c3ac8b5e9e2e49fcf37cac2ce44bec910fb0b60', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: 'c67e2a3f4de17d4d2b6169e981be04a598535048c044529098a48898c4096471', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '072162fe5b08ca0e1bcb3f4751460f2b83daf612d85a758713df8ec9c0ae6c7f', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: 'fc09fcb4306dc86096c6f8fa8d1f330120d603e356ed3419baa51bf130c6d4bc', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'd94ae7ba0fc4e17a1da3b6912cc5febbfc43f7dae42d9a5c0988acd34abaa1e9', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '3f2951d06a0869fdef4ec0dc9efc55cb4fa9e268650f1e6ccf72c13661bdfea0', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '2306028635adb07e02ad041f211896f9ef620d956eb0621f6d223082421fd8ec', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '6cc9d8532d368b9e6d31217bc1a4a03c42d32a7199670298a574fa2faddd75c2', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '42582d42e5ebfae3731f870f3823f05e44901133204033e6cd4eca8ff6c8bb3b', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '3df1936088f44fe18dadd9220430e21d500b49f98539d7dbc2a80f16e782ce33', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'c02cb802773582ad18f9631a613f45ca320fcf7d67015e1c22e3388c1764b2cf', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: 'd1d18ceb5b79669290bf351bd9e49e433e1e05066f1b73ecffb9f51d06477505', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '98c9d7e59d091d10c3eea5028fc682073e9b5b9c847bb2c0d829be6fae535833', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: 'e7b9e2c060d5fb5d06f50e48f90b566ff4d431428dc85c4efca6edc92438c6e0', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '99a143b964c033d55f48fb4d4d16cb10633fa46c8489780ff1a4d9d4588d4a6a', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'f2bb0281654d67cbd19d3f88458ad628e615eb76195084f76d3d64203953afbc', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '5dae8c4d6f389bc4ffae1e554fc333ee91c5737cb3e4bce0f19da3f1d868580c', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: '63c37709d3d5b809f0f323e85fbe9d85071f88bb9b1e498bcac46ef1fc7fe81b', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: 'e7df52e0961980b98e4bd9156aec49b09f3cd61bf2bb0a4d60066ae81137ee7a', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: '3164f937ac01cb68162b0d7a353efbf8235f27e15d59b27d9c48343d29e0d173', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: 'd614763b612b02d8e468e6c61ffc1eb1659f2959a8e1c3f81fdde22491b0477c', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: 'd1269b58181d85544a8c85ea399973e7e2b79081ac64d4b8397d03a747ea0ca6', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: 'f97d74c943f8afd3d72cb51fdfc965ae900b79bca19143c225218729f0f94cf8', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '961cfc3314a1f6ef6c94b045271175c965c05b430721d2b763ce74fbfc032e7c', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70952, hash: '2e5d146ec0a0a43d4471f572495357218cf74c490890aeced4327965a0c19868', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97008, hash: '9d15807a3ddd950d429c56868c3e8fdeadc393d9d75e013d4760d8525c265264', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70432, hash: 'ec4d257308d509fe6a3f6c40ab406fd2f1751308db0b774e5166eefcb9a91e77', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96884, hash: '5f6a8e9902ac113e715b60299f7d751f70969cb9bc90784f2672c2bfbbce529d', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89239, hash: '07dab053d42dfbeb34cc2efbc123e3709aa516bf3900857d94ca6472d4a48b21', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '5b4fba49b231114bbecff07246cca3cdfb76c607de1d22d2bbe56e16111b86ca', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '3b6efc2a0df00dbe0fca5f2ec29e36c9ddd41560ed21a5ac36c890ee479bbb17', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'c6b3a8b54cb3406ae70dccc085dfff11257c284e3bab8c53bc4d5e4c90ddf1df', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140601, hash: '0edbd89f6f2267f409015e4c585e5dd44f72bcd329362a80b353883bb5f8d96a', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '327bc507ace8ea51a8988d2c20d9fffbdf77ba4b24a2f4ee0a656aa07b2cda26', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '9af26f2737fc7eecdcaaa69b614db41636cb45640dfebd448a266f9a9de173c7', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: 'def46da0e4f9baad20d3152f6e352777b8b4f4637ed9d098c66030e8640d6bfc', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: 'b33cf6efbcc5109501a13339a30dfc2c51994164f597a1b7b871120ac6e8550c', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119626, hash: 'b326f63c9ebfcaf7972519a5e5ee74793d4ea650881f17b1607a641b64d599ef', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104105, hash: '430f1a58bf35cb05739eff440764909a5de4b6035a1afb854e064a0343ca187f', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108115, hash: '5413fd82ac953560fbd415b91b1fda7a0f6316d6699a98ee7ea40c861d5e6136', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118873, hash: '9a453fe3de74df580095df173a89a0cb9520eab92741dfb50ddb3e246b8e2a60', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112590, hash: '96802909de2e32301aa67673b19cd6432893fc84a3593207766971a55f7deb68', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144514, hash: '5b3a711a96f596dae564f59312137c9c00b08314db105852324cfe06ba4a7161', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143838, hash: 'a718a74579fc9ed99106b85e43109e38e080746aa2054a5ecc6d82f2ae878b57', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144127, hash: '24698ce6cbddcc93ffd6b2f026d9174887bd65ce537d30bde57ab217df33a6b6', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146128, hash: 'fa49d9d519ba0ca47d3dd7707b904487949d0ab3fd82c0f4334f457bc18ae4c2', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149014, hash: 'de571461928e4a15ec5b3259e956ec353a32dba08cbca45329c03d9d05ccaac1', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
