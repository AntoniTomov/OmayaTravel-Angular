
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
      "chunk-BPOOv9yP.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DXVkBwQG.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DXVkBwQG.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-MImCpZRx.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-L3CmYGbl.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-skjPaOEM.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C0BE7BFy.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DN7cDV-h.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CrGNpQEd.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-8i-InxIH.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DNOOS1OK.js",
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
      "chunk-DlR9z8ah.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DlR9z8ah.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DlR9z8ah.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DlR9z8ah.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DlR9z8ah.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DlR9z8ah.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DlR9z8ah.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-rNrgTPDH.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-rNrgTPDH.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-rNrgTPDH.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-rNrgTPDH.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-rNrgTPDH.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-rNrgTPDH.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DjufSUqt.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-rNrgTPDH.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DjufSUqt.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BOFr7Rhw.js",
      "chunk-lTKO2l2U.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C4rtbc3L.js",
      "chunk-D2jBpaqC.js",
      "chunk-BmVUCTX4.js",
      "chunk-DG__bHUG.js",
      "chunk-Dt5JsMyg.js"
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
    'index.csr.html': {size: 16302, hash: 'b14052007b8f551bf169bc9ad1dbf70ea0a96dc5745cdcf2cf8dd684060d8df4', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '3ef01dcc3173011d9ffe61767abe730ef3246729368aa3bae57e684b43b7d6c5', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'e0395a0dffbe8068b9f8d0b4b997d13c27a2ab10eb9e1001c7e1f164e6d6911e', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: '60424dce7f1aa18e5754fd46df02b47ba228d8f7a87361857d9d21282519b813', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '552806fb983e13d938326f331b77c7cfc43e730b0c325311d0744c50f9ac6612', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '40dbbd18a0f74120d1ad86799f67e575391d514cc04c02248bb37862aaa8a2a1', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '68fd04c43a75785989021013702bc0f0a0fabfb78d06986f33b55e6eea181309', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: 'f13e899b884587da07a476e40cdd1c1fd701647d3e6d93955dd4513227b5c46c', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: '57cbc8de19eb5965b267fab897568c5ef832bee6e9f62621be8d6a88309754bb', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: 'a5c6137b61d3d6fc615b4503c3f1256f50e43581cc32ab0bf27f36dc23ae6dce', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: '50116f920ace5f3f1d84d8e268c6b70258b0d9723d66592df2e6a41c209fefc1', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: '2fb932166b5c687a347231eabc3be4518eb818d813f241e9f1e8c6009494f641', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: 'b6eae0ec975270bff89bd575ea46dd4de354275bdad57c430872b133cb60a377', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '6ef9f8242741cbb9bb430a27c7a9d020813f149b886b4cc55674e31415beed86', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '3ff2e26f117cddf0050c0821c1e584c1af045ca538c2f8fd347a3cf08377fd21', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: 'd77c371bf05e1ddd2e185bb896e5f2b894fb0af1e68de1c338de72769710e926', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'd98b93a87298f15da1911309d95584d8a47e126d6f28d08090513870f81a13cf', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '78eb9a2311f615b03c36ecca8dc629700b91fb60ad640c7da813653bdf465a73', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '78efac0d09977d17c9282d211c06d3a72b630f6d341932ca2cef1423ce1d573f', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '73f8944b0fe9fafe53dc43db3949a172ae436ee6e9a2d0418b22754c2613af9f', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '79e8e375f7a35ef9d0572507eed09e35a52898b26b70f9334574ce59926146c3', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '2fc4f586107d1b2ba92f45d6b1a4417043c5ff6ed76db2af183f2ed98400afdc', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '677125357366a55710396135c63d68897be2e50fb29849053956e51976006ede', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '91dbf4b1619bac0639d2ba1d52b8ff0c1ca950622e824de82b9740091e69e0bf', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '9c99e3a31d0b6ff1eaddd6225614e942e5ab36812c91b04e754597016686cbbb', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'd5adeede611a8c174b44fea44fcb48a3b1fe1c18eb31cb1cf5b389874ee7ffe1', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '719d480fff9f17d82f3163d647e5fa2280b3945b14f7ba633213cbbd199c02b2', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: 'f70324283efd38655d35040021e4adccbbba62c99a85afa0d4f45765003718c2', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: 'f20c7a8954e3add18a784fe8bd7d503ab8d7ae8370079a9204bc0dee0db68e39', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: '2df0e25dca303b60c2a459f54a62347409482025bd39ca4fd6adfcdb388c632d', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: 'ffc7d3719d5db8a6293332429fdb51b3734035d5fe0c657ad25b92535247b4c4', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: 'fe24fef6872c8fcf66773fa62d857e9253601d13fd204f25736fc3b0325a7490', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '976e5676e70e1c6f98013d07015060c5e7e428e4d00cb92b0181f51f43688b62', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '618ba736806964823e718a6a49e57bb8a57a6951bd09fa91d3ddfb599f21a6f7', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: 'f71ebe50abed22e0856bf7b85befcbb3b838eefedbfe3c9df88986204386edaf', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '1a487f1a938008abec415d9990cda102afd4141168526819e3941154c6460d48', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: 'd5031edac686b53692b1920b24eed00560a44a15c5d7ceb71d97eded8be83eaf', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140608, hash: '6d5b59a1e8d213c216d502c4e4a05d34dddf901aadd92383f7aa188f84caf8c8', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: 'ea6a39eb46a47c2d0710ff766fd5ab1e02f94513ca6c42f091f5f273102437e9', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: '39d12aa16a5f86a5bc4802951b070abad930cd129373ed421fd97962634db56c', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '4888884e7bf090e51aa61817ec3c9f70f97ccbae50184195ac02b2e4a0484b48', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '9bb9fc9f4ae4aff31131973221c5e4a1290859216a7375fbd15668cbec5a0dfc', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96884, hash: 'b83ecbc8e32f2d8f9633e0e919868b0a5d2831fc68e6be65cb11e8e2b4f0c4f7', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89239, hash: 'a915651112c55fe58d9a7c03ef0d4a81542dbb0df45510d4c9a14502f5ab1b4f', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '8984738eae875503cf5572ef3c62365733a44d0aeeb857555d51adb4c2de5539', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: 'd3d53f407e3a928fa0bb204fdf42ea5e5c405f6c807e254ae4b5b6ea2f954df2', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '8c155e9d601b3b2596a2e4b5f83eed39300a8ef3b161e29a21bff7f2b09b3f64', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119888, hash: 'fc32a8568373b54a251d0418bea0a566c13ed36a5bc526eee2352113aee0e70b', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104236, hash: 'f6093036d751ad147d18579c5d911d600003a7b856740f198e625b4dbe4256e9', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108292, hash: '98e441e61d844c0d07075a7efe46e077d81fba7ad85e40346a7af4e68ffae2fc', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119119, hash: '1857ca5f4227c0d82ab7dfebfeaa62ccb0adb1077a161c7f0e6ee16f621c4492', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112754, hash: '08892e9e62f03e8a3fa2368e369933d82a526bc810e0f5ba3acb0e335e727fb9', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144572, hash: '742ec3443a4a777c3532b510c3380b6fba689391ac80cabaf038c7d5b7f27f5c', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143909, hash: '811120ce8199dc277ad2cdf79bd45edc1dc2960a7176c872719698298db886ff', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144174, hash: 'd7c7ef35df1e8bac8a60ff343cec262c4662afb8f918a29618cf8c9f48bd433d', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146185, hash: 'ddebc67b334f072bc92d697b9ac84bac3d83c7132d08264dd34a66a2e4754d52', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149077, hash: '62b73c0791ef9169aef56d55730f0d57cd2520057780886387616794a5f37c5f', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
