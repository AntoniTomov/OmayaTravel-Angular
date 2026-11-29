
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
    'our-story/index.html': {size: 77257, hash: 'b455aa101d552f111ede761524a7c0d14979cd140229bf93bcc5191af02692b6', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76680, hash: 'e2cb81c543dbf87b81e8806d20607639c9971049c067a685e9f526baed8f1628', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74598, hash: 'c4966c3baad8d57e4b447355cb81227c43e7c98621f2719322d20c524ffeda3c', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67353, hash: 'c10437d980f2664138eddfcac58528270af68a69b4890d5bddaf15d5fa3bff99', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80462, hash: '75d4a339ca62439aa8742869d7454fba18b02b2f0cb91245501670a4ad7b8862', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 125143, hash: '9813c197f9257a9c7c601988fa111b3962866f00f56a05d4e7957a33b680faa3', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 124486, hash: 'b679e146421349f34ab042398c435fb3cbd1848d7507b3649dd604d6360b94b6', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 121608, hash: 'ed5e611799096b9b353b5aef7c30783216349243aa03ba47dbdb4f5b710d3441', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 123161, hash: '81f73b3aee79510c608cf6536bab2914c1581981c551bcd1044d2f940c855a67', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 118594, hash: '06c495f773a69ae8bad49dee63ecff7a5f3a02a36f7e7c989a9fe4c14b0ed049', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68183, hash: 'c3c16f3d7146b39fb8c5720b6ac470db6ec571cf48770c2bccdec3b26f112c9d', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67405, hash: '9ad13bce85f0a2c99732e08df51b11e7701aa983212a6a0cd265543e6f56ad0d', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77330, hash: 'dced0a84a89a3a7aba5762e8391e784477490dbe9d803674575a2788c7476ee9', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76209, hash: 'ae4bf9c3e2e4cc398e82360ffa4f255e9240dca6d27738695dd28af9eb24a93c', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 82475, hash: '8654ac8394bfa0af524a00ea548bdd6e336bba6fc72c5a009201ac57529f49d3', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113483, hash: '5adc696228e59170e687ac726d45809162fae68ef3255528a5f370ae3b54f3d4', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104225, hash: '7842c56ed6dc0ffb128277fa0e5a5fb54d4bb32293460abd3a4eb8eb5ba27635', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107012, hash: '3e29929ae572c2e063bd046f831b80d91d2ab4f6ae7bc37863d45307639268c9', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115839, hash: '39858b30598864428cdec3a551dbe5254875b6cdd63a45ee70e86239ee0b6418', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115622, hash: 'fb034ecd9d3ec7fc9ad6e8f62826275c6a7a075d8e4cbd2c24504d5e2b06a0bf', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 87942, hash: 'a7dec2c1a1f7f892e9cce38783214d206d2521638f8a4cb33e9a13c4ef443f7c', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87719, hash: '99d904736dc5b9b37fe981c8dfb8da95cae79e42746f2dc8d508f521208a3c59', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70514, hash: '6f898222f719a933aceb60483e3a21961456a8b1876e6ec9bda5410ab4efb20b', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96502, hash: '4476365ad22d994ba0feb45cc3399ab935020da020e2f9f33a163cb02366a178', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 69997, hash: '00fe3cdf3e021ac747170c10b7d2c2a779472514c3e8c3d026e6e17684b479a1', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 118276, hash: '5438fab4c590693c7c68c950c349c75e299c79f384dedd85136525d4f82db6c2', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95070, hash: 'd3a3662cc020edf9d5ed7592f082d5eb283e487955c1394798e7b5d5e9fb7531', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107886, hash: '307cdda9167a91e0c89d533091609019671ab441b763a9ca78d4478a153c96b0', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95300, hash: '59f2a2d90c0fca5966d9307b11de31534dbbecb1fbbaaf24207a4202c83babf5', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94457, hash: '6595b63d422c64076e991ad9a36599ddc866db4c1ddef18b1f2f68cb0bce7d9e', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88118, hash: '036700ccd49dda2c345d82b36018aea9b420ce0899121f2cf789e70ece9301f7', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82521, hash: '0ebb1c601d0822f82fbbc24bb572991716bec1d3ec0732498e535f3b9624f9cf', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104459, hash: '3e421c4737b8c35d502ddda4ae65df22803066eee2bb26674919d9d3eb9de9e3', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94490, hash: '8acc2122caab271a0763cc75b050c4997d64946bf894370d3c13a4c8457b6634', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94411, hash: '730fca79bf1ba30da8e2585fb46c285f3a3979d9ccdd8f99f2392083788e1383', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119389, hash: 'dd00bc93a662c9f980931794bee989d73e13da48a3dd6e32551973ce2158aef2', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103765, hash: 'f1da2b7dcd6cf0a353f1f9046c13ec2c231ca2cbda666fe782cfdd6e6cf894bd', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107808, hash: '3659a63bee4744decc4eee159a31bcb835d73fc731a55753547e79e9c108a756', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118623, hash: '6f51bf78a37643c63fe6a1a2e16c908f91c84254a70b2a873c04479cf69b7d29', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112273, hash: '5bfbd6a50d93b8599d7993a73d77408a18d6ad4391de2fe2c3bb2eb7364acb92', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 118617, hash: 'da1736d1efc3469885df14e8c3138ffd233cd9b85c627b7864feb91912df84d9', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 121096, hash: '3e98e8176256acac35904c342cc348f857e6aa069f1feb9d46de07fbebd74dce', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 119502, hash: '249182c7598a0cd818ff13ba7f9f671c79ba5bb3a1d1dbfc9fb624d38c52939a', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 118886, hash: 'ce489e0d027c3683403ae2193480017ec86323c81e0d5c6b150e6f1ae631fc94', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 124608, hash: '89a910b51003ad3635cd615f655a3e7ff6b7b32d823a386c7ce09283c31f20c8', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-FGDQIAWH.css': {size: 14325, hash: 'FcXrRoz6ZUA', text: () => import('./assets-chunks/styles-FGDQIAWH_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
