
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
      "chunk-CZwG5IgK.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-B0v3eIy7.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0v3eIy7.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTlW7VAD.js",
      "chunk-xIVa2n35.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cr7T1hf-.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DFbCExfw.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DvgpNubc.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CbYcQL5O.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CFM5TSN8.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DWNRCmKz.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-lKCQX1C-.js",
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
      "chunk-B_hMpEhU.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_hMpEhU.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_hMpEhU.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_hMpEhU.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_hMpEhU.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_hMpEhU.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B_hMpEhU.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cmx75wtH.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cmx75wtH.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cmx75wtH.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cmx75wtH.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cmx75wtH.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cmx75wtH.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bey_XDws.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cmx75wtH.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bey_XDws.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BnHr4Hvb.js",
      "chunk-CaHqUBNo.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BrUYfsX9.js",
      "chunk-xIVa2n35.js",
      "chunk-C6lN4pqc.js",
      "chunk-CRLVLaWz.js",
      "chunk-D6bHLlg4.js"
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
    'index.csr.html': {size: 16302, hash: 'b1fc783de83c7287d5b6001c30cbeb8c5749fe560694d01e1b68c0a690531df2', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '4e3c594b4cea9a64cf7507c41c80b673b7b6e218ec2c6c56536ebe170303e140', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81741, hash: 'd1a1bbe6207a599a03365a81465e26a9c6ab2d05263a29a10dac17b624ee8b57', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82356, hash: '917eb0d6007d3c7f7d97eafa48201250cdf63d0e41230dfd97f6d29e14787e3b', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85671, hash: '99d07ab9805bea94eda65973f496fefde4e6cb7e0e2d849245e1c70e3a88248c', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84177, hash: 'd86db3b9e4e69ef49b4fd10c86cfb812d1dd3969f7f225a59eee605d10a30579', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90231, hash: '3583d630b9156baf997b0a3003139b81bb5a2a7a0d4ac4ac221449dbf49d8d42', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111675, hash: '5ca08ed55482c2c3f7ce9039c0d19777561b3af7e466189b6bb530015a69441c', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80223, hash: '8d5be55de890291440f40fc06c5726377e77f0b597445a28e724d31ff01b61e2', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99662, hash: '1c3062d53c439dae926923f4badb69da4ff1ad7079e657f862a5f34dcf174343', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67506, hash: '607a5f359f7e6c6ac505ed48965464bb7d8095f54331a914d803a76efda71186', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83532, hash: 'a34f1ea29c473bfc5a8dc69d42b5b3871bc5d454870c21084c7cbb8cfb3be67b', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77380, hash: '2221c97576158edfe9b1ddaa270353413ae9ca0e2882cf775203839dfce791f7', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76803, hash: '4a0060977e9ad2f936393089dbc8b11888a081c642cf938c16736033a8523b6a', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74721, hash: '8f23c6eddebb990dcf980da3cad61654fcd7a9f099935dcdc7bbb67c995a8e38', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67476, hash: '88f8fe9b93e893dfa5e0634ce722971efd2a51ca19edd4ba9d45c9aecd0f3d8d', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80585, hash: '6c042f8d517e0f64fe42b09d00000c0eac577552200c4d496774c7d2adb3e178', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68306, hash: 'ba75546499b52927c38a3699a25a8a72e56350837b8ddc9906b404014ca151dd', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67576, hash: 'e02a90dc9640dd07b65469bc783d9808dff8c879825239f5eedad2e6f5328d6d', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77875, hash: '62470f4524af647a3ecf5d61943192c1a62e47614eff9ce69daf53f56b377c36', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76644, hash: '270f93f25853402de4be4c830ea95a83a66fda315d187f35fe53a32afa912c28', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83341, hash: 'b7a9d7703e67f1ceb5e271217809a53f04a7e929b6db544d2e876a30d3adfc42', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 144101, hash: '71bb710f022280c9178fa084f19d0528407c0e2e7fdf2e4b5d30b930292afb25', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 143465, hash: '77278ef0168aab43cd7ae38e7dd236e60210381cd101fa6e8e8c509d6ff7497d', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 141074, hash: '638f7b64a6cef4733da1272d43f1b41f94287d6af6bd69400beb74c859ef1d95', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 141695, hash: '4aeec469be0515f8a12cc7a6749e066336e483374c3e27f95937e098b2d95356', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 137309, hash: '00c90aa180ff9f8b20a75db1e5c52804fdc34ca2c08169070169a32cbfdebf8a', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113606, hash: '0a87caa86b2fccc487acfd2d292546e3afd6ef6d4191c49b7e5413abd9a3a79f', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104348, hash: '1ea0bfbd0c772e467ebaec684211637b11536b4c512ae3244de16e3efb1284df', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107135, hash: '49c41daf3cd09cdf83e862cf4dec372d146fef9eea8f2918fb2a0d817c34780d', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115970, hash: '185c684b08dd349ccea825fb89e0793465c3b539c32776315b937348e7cf5273', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115759, hash: '724002dc76d29b95b526d627614a1f059f86f264afa4e0d5ed407ea10cd23198', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88104, hash: 'f2d9674711621198f348f822790de8c221a9b453cb67dda07a3ec6bc342d400f', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87881, hash: 'a7ba9387c12ec66fce40c27f2c98416ae3ee1f1aec65e1b984db1d623f7493f6', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70637, hash: '1a6460084181686f8d9766d9cfc7ecff5978ecfa020b6504d4a601b5e82f302c', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96692, hash: 'b7badddf6123dfb85b100a9027a5cdb3812794f5cd8a7d4a2ccd91fab4c5636e', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70120, hash: 'e95c15e5ceb28a7416596ad77c448fb988ff9b83bab803369f2f9ac12306ca61', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 137251, hash: '9fdb7dd1783c54ca497717dd30841fde7bb46c7fe2ea20dc0f3bd9f803a1b33f', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95187, hash: 'cddecf1a76fa58e8b04cc7fe01d73e0e048a138f936357d3af2c54e3683e3323', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107989, hash: 'e81445a39bbc409e9771e3538f40cbefc2b118755729f38a658be83dd8b50563', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95415, hash: '7ad9b385f78c8daeea16ded5da33224178f6ef8537de60163f4bc37e6304684f', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94574, hash: '5df7918685d8082197659abaf168c7819ac15a5caef225ca65bf88938fc3b294', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88252, hash: '6fa8559f0bd7247242a6647e2c1a83bc15bde749121ee656bed8b4eedd6af150', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82655, hash: '4d4b7e74bee7c35a70020a66010403a86e90ecb223bfad8e4e6b3dd06422ef2f', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104693, hash: '2fb6b4f512ec44dcf6cfbda2486f92ca1a680c41e1efb8d6c4b6f05112e22c30', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94682, hash: '815ce836eb939b83c72e71c73d6ca803cecfdb51f7d3ccf3be1c9f3f4e443d11', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94603, hash: 'badcb8367fae8381ddc4ab0a39099b2357f91f3e14896a315946c0f38f80157e', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119333, hash: '1a1b677dd48456a1bed8a213801b166de1517ac7200d1b3348ad6654606076d0', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103812, hash: 'e7006d2f6508ce7e66c14dc80efe09317e386277ed159a8dd1d44603b29ef6f7', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107822, hash: 'adaa433a22167f20cefc8d6628e59dcd555143cade6e959e16017c95203fef49', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118580, hash: '2abd086c471568ce5d6c52fdcf130b2e9318cfab8ed3d6037c696f2ef67048c5', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112301, hash: '20ed52ad55c776bf443ae630407fdbdb68b31e4f2b8bbc69dfde6d7cf2a19d7b', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 138568, hash: '989a88171e05b97d17ce989ac6b10f0271a53bd0d01a25efac5c814ce4a45515', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 140529, hash: '2ea54f45e2a57f7d95efe3733b5aaeec35658f9642af3502485964fd995fcf14', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 138037, hash: 'df92f5564d857f1367caa353ca937ba80a54cdd6fedc5a180e32df541949dc67', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 138689, hash: '7612228d724f79c9beb94504e93fd8337bdd876ba270c39324f0445c526cb957', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 143584, hash: 'd4d4d662693af31e274aa8f37a78b25322645724b9b704fe17066d2c4906b4c2', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
