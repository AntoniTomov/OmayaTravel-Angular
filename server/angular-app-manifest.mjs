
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
      "chunk-DOyG31SG.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-D7jZx-aK.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jZx-aK.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZ6WBZK_.js",
      "chunk-F-xS3RmM.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DmvmTT6h.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3CmHPWhD.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D50XnrjE.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ButoBGNG.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C3QJM8xJ.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B6otdjeO.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DG-IvgYE.js",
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
      "chunk-D6X89E2W.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D6X89E2W.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D6X89E2W.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D6X89E2W.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D6X89E2W.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D6X89E2W.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D6X89E2W.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vpvZ3JD6.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vpvZ3JD6.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vpvZ3JD6.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vpvZ3JD6.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vpvZ3JD6.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGrSxErF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vpvZ3JD6.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGrSxErF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DH5OwFR_.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-C14Y1cPy.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vFp4GntF.js",
      "chunk-BwW_xmlD.js",
      "chunk-YoyrkUaj.js",
      "chunk-F-xS3RmM.js",
      "chunk-B0NsBYoJ.js"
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
    'index.csr.html': {size: 16193, hash: 'eac8ca8249351b796b6989d8b3f202061640bedecaffbd62564b4bec56180ae4', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'e74abf68584287af0c08a4572a2e67f24bef74f8d9dd892f5e918aa5468aa36a', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 111552, hash: 'd68a3a27408e0b7eaab81bf4ad3ceb3d5ebb2c9aab28fab16f63e5b1d4b37af1', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80100, hash: 'ec041e5c8725292bb4bcc4a3d7db15a475d64d98546065d2f70ff1f8722de373', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99539, hash: '9072961d9fe22d960a31af9fc2d9e4c0d99725232ec1e31ab1bf40f54647480d', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67383, hash: 'a72b0452fd5913c2749dd274b66f2a7b33acbd19361f249fea41ffd537d6acea', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83409, hash: 'f5cec030e0d2d768f559c899a28fadc6ab3a7730f09bfc5d33a255e918553aeb', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77257, hash: 'cdffe9c427405d7455462523e4c0b82acd8ccaeeed4708470bc94beae471da63', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76680, hash: 'e9e93082e859c1c806bd996a610be3c8a4af7ab823f7d0b1f0daa8796d723eaa', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74598, hash: 'e651c2ba0825458ebe5f678a405a29cf23a2f69a0e41066aefe5d2a437b5c9f2', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67353, hash: 'b71ff1d65aff56e9870d3e8e3b85d973139841e9739885dde5ca6fcee547aac7', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80462, hash: '35d7b890ff8ee2e207d3157c86bb575eb2a6447ce14fd99d078fdb297c0b33e7', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81618, hash: '5210c8d0d4fe99c492ec5dd26f653efd39ef2684aa7d4598033aaaae7b8475b2', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82233, hash: '780e7138068d00fcb8c953598c7ba9a04d932bf8e3d5556aed729a9f50f6ec0d', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85548, hash: 'a067a903d8574742c77075a51a62e4244b5eeaa8d327ffb0197ac65b9049eac7', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84054, hash: 'f2d09b214869b478fc660ccbc27ab8eeeb3799fcfc853c063202ce1d7ba30508', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90108, hash: 'c63b23e49be48ebf1a4991c6719a8f89f04c975cb856886e7953fbf1a511dab0', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 127282, hash: 'f287cebfe27839ed577b15acb9a173897bdee12c3f4b1e99a3d9c5e4d1042922', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 126625, hash: '9d3df415928182c52a6e8682c573e82f98e7b73172b46e445d95798a9b80cde0', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 123747, hash: '8dd992366666c165c024253fbd6cd8b73ad1f4cfa1e2064510195aba19867768', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 125300, hash: '099a85975685181bc16023c6dc696a5e018eb22c71f02bdbdfac72993f52cc89', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 120717, hash: '1c6acf55a4ef8393f46d91a197c90ab44fccc3ebe999a6902a2719cabf97abab', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68183, hash: '59e7134912051fae788bef85284f7c0b34f4efc204ee4e0d5851e6d73ae69998', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67453, hash: '21a4fd7adee97597714d43d86dcfd810a6cdbbf9b35bfaa9c4d9d219df5ec1b7', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77752, hash: 'c937d77e60b9e102ff3b697a4a03f591a2ddc434c90f01991148d63571e7888c', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76521, hash: 'cdb072a8d9aea00be611b473b133198617c1f06ab5b9b23d62e61bb9b6afc092', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83218, hash: 'fe97dd071a32b0050d9b14ac91c3af017795531a78c02ea17dc5509c6eee46dd', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113483, hash: '3a1477970972a28458120f56eceb78c118700e10eee605d2ac4d8b7498cfccfe', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104225, hash: '1d5bb46a4491f03ffe86c02f6a36d6c885ab3193815c0df70f82b018482a8e7c', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107012, hash: 'dcaaec370d12fbf7b701e1fa8c94bac2821e5e8f9e8544b28ad84d544f31c094', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115839, hash: '6e1cc643454d0ec24905844d3332f06a971485cffc5ae33b2987434ef48f5f45', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115622, hash: '5fe38aa3ccc128ad23fa951bbbe6fec2e5aff7d1aaa1bfc3f3a1bc138a437569', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 87955, hash: '9dac9340858a5918b56017176b12da036372fda7c93e4e6875a674d69e376dea', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87732, hash: '895be8399354c6a9113869c077be710645a2b8b2e420d4a571a9e2b302b4b3f6', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70522, hash: 'c4e1bfd11c6b8ae5663a1b4efc66d58ebfcc7cc1afeaed36c872a77ca8c1b00f', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96522, hash: 'b14ba2071aac27bc7f36f307be728b188c9147a012307d2db29d2af773d4a1b8', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70000, hash: 'a94c440130978199c8c423ad34b4536bb24b086c0490c4a812da48d8aa3aa7c6', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 120404, hash: '53f79ee6d4fff7be56a7fe0a425f564ca5665cee893b5f4cd6282a06a7c313ff', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95058, hash: 'dfaa6a00b411e44caf5e9464c70e7643060da7e965c72cea173d8232763e55bf', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107846, hash: 'ccc80f521bbe78915a8bb1a638a2473c0f03fb800fe8f318a232f233b47d7b76', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95284, hash: 'd1b3556b524b7cb1d67bdad05efaaad9699197741d38593815a6633e52375bac', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94445, hash: 'b7904a502eb784d8af39ac9a0adf6db938b65430e4914d69a12cada053f42356', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88097, hash: '1c50957599db89a74a7d6828760c53251ed01933154f2fc25e49cb0050734fd4', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82503, hash: 'f63763334ac2211b681e1d7edc8d00acfc9651db88dfe16d0bfa52edee1f2044', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104455, hash: '539b05472bd223c35cfc1124e3813e2391aba684dde81f7228aa4fad42138e47', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94487, hash: '8204a389b44da712439b14c4b486775a3a6a2fd83b37055a548716d6426f2650', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94408, hash: 'c1208a42eb1337e855673583ae7c64dee7f8249afde5946a7e14336f2e4f01bb', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119494, hash: 'ba43db059c57b8bbdd4c28fad5c49b983e01773e71b67d0a6dddaf9b964793be', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103829, hash: '0131da0b5b47c08c58088a39dbd0e5d235b184cff294e1d5317fd26cf92fa2d2', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107891, hash: 'f12c7d8eb0cb8dbbb24f2eb5ba41565a2e9323ae0bfca59676d78a67c1cf4bb7', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118725, hash: '8515c12226d2d9321c29d2c6e9ed032bd9a0bcf8113f9a961a3848965aa2a9a3', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112353, hash: '8535d39159e97b4e13b7e9b342dc1e2639a6f149da30c80415374bb37d06549a', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 121111, hash: '2f233200277e5923cce2d0fc0423dbd20aaf257e64c245dc3d1ad0ea6a16b4ea', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 123224, hash: 'd1e36a84011aa3ba29246f9cf7d6ff39d252aef9701247b046d5b702bc98b1ce', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 121630, hash: '7ad4b482c9df05b051599d63c807c2d39c2cb286c36350f183205298729b347a', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 121010, hash: '360f5ab43401aa64dd07ba66ab1df35a86a0b37ac2dcccceb9d26cde4d900603', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 126736, hash: 'b4ec68954fe286a8732f702f3840f3cba4cf498644df436883a1b2621138be61', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-FGDQIAWH.css': {size: 14325, hash: 'FcXrRoz6ZUA', text: () => import('./assets-chunks/styles-FGDQIAWH_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
