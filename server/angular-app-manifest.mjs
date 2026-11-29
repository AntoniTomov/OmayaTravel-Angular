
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
      "chunk-Dp-Rzhr2.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DhXqHJvO.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhXqHJvO.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BfROYe4V.js",
      "chunk-BTwN30KW.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Oy-_OGVF.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3lzruexf.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CShRqs9F.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-MV-8_OjV.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bl5_CKsi.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DMdjKUuU.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CVZNeX50.js",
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
      "chunk-C7fvGp_c.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C7fvGp_c.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C7fvGp_c.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C7fvGp_c.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C7fvGp_c.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C7fvGp_c.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C7fvGp_c.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXd3_FOv.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXd3_FOv.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXd3_FOv.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXd3_FOv.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXd3_FOv.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B9ct3RzC.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXd3_FOv.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B9ct3RzC.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DF578Upp.js",
      "chunk-CfszphAc.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DZmsn9R3.js",
      "chunk-BTwN30KW.js",
      "chunk-25nWyLGS.js",
      "chunk-Bu0clYw5.js",
      "chunk-SZHaOWXX.js"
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
    'index.csr.html': {size: 16193, hash: 'a4b791e389ff27c27aac0207b2c55a497205d4968f90e82bf6b667311c4f8231', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '59ddf36aaa167d8467dc808b8c3cb1e0ad475ff9092e4f7bb050f43c62b0176a', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77257, hash: 'b455aa101d552f111ede761524a7c0d14979cd140229bf93bcc5191af02692b6', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76680, hash: 'e2cb81c543dbf87b81e8806d20607639c9971049c067a685e9f526baed8f1628', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74598, hash: 'c4966c3baad8d57e4b447355cb81227c43e7c98621f2719322d20c524ffeda3c', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67353, hash: 'c10437d980f2664138eddfcac58528270af68a69b4890d5bddaf15d5fa3bff99', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80462, hash: '75d4a339ca62439aa8742869d7454fba18b02b2f0cb91245501670a4ad7b8862', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81618, hash: '0f7555654dcfb0cfb908d68d4b556f95be49076e0fe3e3b21a73cc86c34d7c73', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82243, hash: '92da46cb3610318e456e8a3406d1afcc72e94a87e567080844e7f17f01bf0fe0', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85548, hash: '19e475b6a594b8ac1887c279906ff7a0a282c6eb3e0eaec2ad44c071e6d68ca0', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84054, hash: '9e45eb0e1c70a8292212e801051cf0aab0464285c3973b3984e0d1c8bc80193c', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90108, hash: '5f0b77f3046bd63016eb5bee34e4b537efc118db5565d558ab10c21d44529952', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111552, hash: '55e2a800dc7aa804d72d1630e1da3a250ad0b3c8fecb1c243610d3954ae15a2e', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80100, hash: '8592261661513bcc3ad4642ae5bb6f8909ed0a6b79c23c6b5c1ae75165821657', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99539, hash: 'e4b601763e6e29e2b8c08eeae4e533c55c8423b685c9c2d10f8509f470f38f14', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67383, hash: '6934ef088c2e293b24c57efa6ea2a3375638529ae9e4990692ac3a65ef280303', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 81558, hash: '42c2c727f303ce8ac4cc98e59581a2f068d7a694d892dcbfa03a214eb572edf1', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68183, hash: '36aa0240d7264aacdb6fe61d3fee6d3ee511b7c6a33b16f2cfd4f48d44b250ff', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67405, hash: 'a2b594b612795e5def1d590af1bec6b37a24d734dffcac2798c2e1e744099436', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77330, hash: '6173364844a0d3b853ddddc4ccd72b1c47e860547ab2a0bc442721200ea2c0ee', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76209, hash: '9a557f792cf992daaa55e79a0d85fb79782094f5f95efad8263b7fa6bca6511e', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 82475, hash: '99310fcf034693c46fa0230aa17923b59b334b53295cd1c5ae96e43d14432bfe', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 125143, hash: 'e889a4e32ca2f61d9c2b112823d90bcb9421fd34f2db8bf03ef44bd8ff114393', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 124486, hash: 'b2aeaf7f23ee1b343b82376fbcf136915040763f6534084556b6b58a478c3d4f', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 121608, hash: '27c97ee7fa01b7345773a598605c71e34390c8d619ea632a947cfb1b78897f37', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 123161, hash: 'bc29ed7793bf0c05168c6964da2ebae25ccb87720a1c5db6f8dac597261a8579', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 118594, hash: 'ff8a9ef50970338ab306befe3d71b74726d05701030396522571398fb74e4e00', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113483, hash: '837608c6dba72c3c14ac23846294e102f59e9825a48bbb31a7a91a1708442aab', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104225, hash: 'a71d07d6a63d56ad3d9671589ba2cd261e7c1fb5494c45cd35bd74bd2aee204b', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107012, hash: '529b4ddaf6db2bd8c957599d3ae795e2e80441f16af1b4537d6fa1c3ae81a653', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115839, hash: 'e16d68f814a16312058204374033dca05f184fb6adbaf4a8c26e9148869f2f21', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115622, hash: '8a92b50f14225b88fa7c43cdaab0cf85329ba14894b4c941cab40341c008e2f2', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88097, hash: '96d96a27eb9b4cf2bc6cbb83c6d53c04e7dd5d013242c369e66a770e9573d947', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82503, hash: '217c88c7de06481a96c7797915e81ccf5ba6a5867e15300099ae6bb08cbdaea6', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104438, hash: '72a5e47a50d74f03b492dc2a970966a1198fe103923e59a65db757405d32b235', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94477, hash: '743ec06f3ea50183aa100daedbf12948da64879aacf69609306c1ee68bb5a48e', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94398, hash: '97cf7a339bb8a1c522ce281f14f117a551f6de635ece59b9ac851c8af4c2ae0e', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 87942, hash: 'a29561658242944d7e88f6260620ac05613bef202ed0a56cbb51504de8a11783', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87719, hash: 'd0407cfcecee0ad081c6e3ebc861b7df0ccaa0a3eef8cab3d39ad69cb32abea5', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70514, hash: 'bffde0647fc58e95c205cc3abc05f3990223f39cbb6d591d106e546099d391fe', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96502, hash: '05a4c01c572c750379245beb0d2d9a8c99b3b01180ba7d918e3ea233300b8d64', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 69997, hash: '8f1e27f6a3d84bac9f76456e318e8e9895b5cbcc6cde9ccd0a2d6a1ee19b592e', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 118276, hash: '04887609feaca7e14a96f402c77d94f8cba4cba1ccafe8a99b24c30e86d60f6e', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95040, hash: 'cca9912d1b6ef62cd239353e540dd751a3c27a1a32915cd5c9944d3e98c0a38e', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107792, hash: '4959deb0f55d0aeb2631d844d2d835eb64decaf88127a36276557fd2aee0ef83', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95260, hash: '9ca6b883aa6e00cc8e3c2e30c72adcf4e821833246adbae08189d36d9bf45f06', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94427, hash: '214926cc472e21f43df000b4e96ddb4446a1064ff3217a74deb78dc0d47dd429', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119192, hash: 'd411eb5998071f14b5433665e72a255d849a121843064f709ad5d86f9c27d6db', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103669, hash: '860548208ccea5a3fa645c5a4da3e57e55cdac29624cd562ee33d72dcc5776cf', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107679, hash: '9941ac19f646fbef03b3a98ef1888c94d8d58555185093fdb252797263f0b433', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118439, hash: '315498b8e2b78da9b0febb22dd319c24a53f151de844877a6655ac8e8a4513cf', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112152, hash: 'fc51f846fa456fbc9b4444c3b6e46a5601cef9c998b517d3193bdc33c53de27e', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 118650, hash: 'b48c39b1d8184a4313aec78b624e0ef61ad77f94d9516f70f551f8a52693cf29', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 121144, hash: '006cc09f9b46500e6e66f1ef33cfa3d42aff871859929bd5d585acaecfbd5c51', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 119535, hash: '40c8b24f36d1f31fd7f4290a3e5a89569e9846462eb7b0c53d98fd394db74abc', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 118926, hash: '38d2442c60a1fb273c5ea89ead53cfc920fa40fc94a590894aa10cd40db76b95', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 124652, hash: '2e8c3c2eb344c26ec5bb26ee59b2dc2ab7e081526c2e4bcff2dc4f34fb6cb201', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-FGDQIAWH.css': {size: 14325, hash: 'FcXrRoz6ZUA', text: () => import('./assets-chunks/styles-FGDQIAWH_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
