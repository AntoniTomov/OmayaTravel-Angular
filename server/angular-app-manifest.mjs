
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
    'index.html': {size: 111552, hash: 'd68a3a27408e0b7eaab81bf4ad3ceb3d5ebb2c9aab28fab16f63e5b1d4b37af1', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80100, hash: 'ec041e5c8725292bb4bcc4a3d7db15a475d64d98546065d2f70ff1f8722de373', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99539, hash: '9072961d9fe22d960a31af9fc2d9e4c0d99725232ec1e31ab1bf40f54647480d', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67383, hash: 'a72b0452fd5913c2749dd274b66f2a7b33acbd19361f249fea41ffd537d6acea', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83409, hash: 'f5cec030e0d2d768f559c899a28fadc6ab3a7730f09bfc5d33a255e918553aeb', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68183, hash: '80fb537852050937fedf276f1f9c976cb4c76bbb9d6431914778b63daa41f1f2', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67453, hash: 'a6c513ce7849df38e4491029be7937ad8879c132e49e655d4f6e65962444ad9f', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77752, hash: '4924408f3cb0c4a9fe9542bc42906c71eb179706b35bcda4e841097bdd599d59', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76521, hash: '5497e6a02890de20dba04465179797b7bf32eca95a4201eca23e1c15e3ef9cac', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83218, hash: '0887d4b096b4c52d79e0a261741bd16222786b988ac420be4ab0b6a58eaa93d4', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 127271, hash: '560c1f099cfb9dada1572cb23fafe17d5a7ddfb02569c9127159c14e0ba9f499', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 126614, hash: '274d6142ad6659a8759e1e35c7cede0a45809b8b3da45bde2be56a59a3c99c27', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 123736, hash: 'a72a735ae36c13091a3adb4531e09eb358428ca5c3da4b75c7528c19b0b84418', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 125289, hash: '24120080a3c0fdac9ff0990697fb6c885d319f64fdc18f1a965e60cc30179921', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 120701, hash: 'b091148b806fb58c808303acddc6c876bb24384210190b26b538ef74e8523a95', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113483, hash: '63aa0c74a3111bf3d45f43bc51e9871231e6772954b5fb884132d4fbd3f84368', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104225, hash: 'af18233b2036b12812644af202f1713385bec5e25741fcd1bff853e7596e69b6', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107012, hash: '725caaa6bbc4b30a9278b5d8dcd3d2016fdbc9caa1b884757df051842c969bac', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115839, hash: '05ded39c2b3afaa98058753411179efc67b78cfcd30f6d3a796b5ce4a4fdc679', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115622, hash: 'f731070fa1c9515fef0aab0428505dc3ce8746fad73b9def6798c285e9a02277', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 87942, hash: '198bbaf0dc65d8578447aed7ad416629048d358c3bf6d7fddf175134afc7355e', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87719, hash: '4bb3ecd53279fcf7a12fab9123f4aa3fa0294394ddcd0f8ad0f123e5e8ed9ef5', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70514, hash: 'f9dbd83a026752d8dd0d02de6a229e77e2542912069663d8981789d826f87bcd', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96502, hash: '4a16739476a60abc2e53ac22fcff4a14cabcb28620aacae68c40abcd997e1828', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 69997, hash: '48b7b4844ce036124ca28a613686581a783c2aa553a22e9fffdf62e5d71c6f76', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 120404, hash: '3166b1b7f652a3c1a003d8764752280fde0f7275b4880b10b1b11c8a7086745f', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95058, hash: '4f3f76f6a5dbf5c095bc95be695006153f1128bb9fffc94d089c5a60e4e055c6', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107846, hash: '5808f5630c9a8c66f2cef1e00d3c6b155493b508640097e85958eaf447a058de', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95284, hash: '0780b2ced1c608611021401becd7d3c5d7ce148300c2ed8baa7175eac2b37a76', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94445, hash: '7698c75bb83e6d00bbadb4f112a9cc5eb9a02edc326e36011513aa8f87bc4171', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88097, hash: '6e477349f47270c9d5873ec69780df1ec72770904257b108b6836e5c5669bc35', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82503, hash: '1af1db188bbb515cb8a2a7465a9fd6803b989ce5495c3755b74db8229c81e571', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104438, hash: 'faf77dedfae8ffb4d1e720b7588a6cc5d8b7956abbbd9c9890293b866f02b9fd', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94477, hash: '218a63aff1dfb6656550b2ce0ee82c81946f145baa76e60602b838db4a89ec1f', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94398, hash: '73a961da75df65335251ddef70089762eb4c53fa12af62da21497a0b8dd4a9bb', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 121111, hash: '9e6d40b047ef89c57d3eebb8085170b3436c17c478f196ff46ea15c3b39e84f5', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 123218, hash: '2f50a9abb6e45bd8f90d42b38bf6f7539379d9730a9b40c051f8e6ee4faf162a', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 121630, hash: 'e0f3c7c2462cf4607981aa8c49c1039646019fde026f8a95c79d457ad93e21f0', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 121007, hash: 'b3948953dc8aea71a34eb5688a30e91c1c4bcd2e74cad754ea6f1734000d34cd', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 126733, hash: 'e2669afd8c2b6f5be0e9f0e74c91c1e37033093a52f5cdce67bf936140b55edf', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119389, hash: '13050c06a81d136515b15ff02745f06cab87a9119fc56e15d3f888faa67a13f3', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103765, hash: 'b18648981343832f601b62e51ff3e49e9a9794bb2a1d369b0916b3ed6778c6e7', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107808, hash: 'a6ebcf8aff5ce3218ec87b2a996a645585eb73385d610c5e880aa78243d0c8d9', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118623, hash: '3772728763c1de615ef489af295a9e2907517f8ae2112f9cc539e76ea6a42909', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112273, hash: '4fbc74da95fe67a4af50353579ec54b2ef3a73b73c019d114d30ce7c2a6e0fc1', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'styles-FGDQIAWH.css': {size: 14325, hash: 'FcXrRoz6ZUA', text: () => import('./assets-chunks/styles-FGDQIAWH_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
