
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
    'our-story/index.html': {size: 77380, hash: '2221c97576158edfe9b1ddaa270353413ae9ca0e2882cf775203839dfce791f7', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76803, hash: '4a0060977e9ad2f936393089dbc8b11888a081c642cf938c16736033a8523b6a', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74721, hash: '8f23c6eddebb990dcf980da3cad61654fcd7a9f099935dcdc7bbb67c995a8e38', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67476, hash: '88f8fe9b93e893dfa5e0634ce722971efd2a51ca19edd4ba9d45c9aecd0f3d8d', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80585, hash: '6c042f8d517e0f64fe42b09d00000c0eac577552200c4d496774c7d2adb3e178', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111675, hash: '5ca08ed55482c2c3f7ce9039c0d19777561b3af7e466189b6bb530015a69441c', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80223, hash: '8d5be55de890291440f40fc06c5726377e77f0b597445a28e724d31ff01b61e2', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99662, hash: '1c3062d53c439dae926923f4badb69da4ff1ad7079e657f862a5f34dcf174343', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67506, hash: '607a5f359f7e6c6ac505ed48965464bb7d8095f54331a914d803a76efda71186', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83532, hash: 'a34f1ea29c473bfc5a8dc69d42b5b3871bc5d454870c21084c7cbb8cfb3be67b', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68306, hash: 'c9e02f9b0525420f5bafd1a5107ea361db2e26f514c19dc54d337547b3d1155a', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67576, hash: 'c6f189e0d98b307ab3e3ba99555f4999bc5fbb7acbc4baf19094de88ba1daf4e', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77875, hash: '8256865d336a3bfcceb211f60aa43c86cb9f4290219d88c6864017199cef35d1', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76644, hash: 'c8072a869156d705d64d9b3c56b25719cd42e8fd412fcbc64da9fae313cf2da9', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83341, hash: 'de66304d9454f03767540f928e10807c1ac43a3d1e0c39eb608ce27234ff3bdd', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 144101, hash: '71bb710f022280c9178fa084f19d0528407c0e2e7fdf2e4b5d30b930292afb25', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 143465, hash: '77278ef0168aab43cd7ae38e7dd236e60210381cd101fa6e8e8c509d6ff7497d', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 141074, hash: '638f7b64a6cef4733da1272d43f1b41f94287d6af6bd69400beb74c859ef1d95', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 141695, hash: '4aeec469be0515f8a12cc7a6749e066336e483374c3e27f95937e098b2d95356', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 137309, hash: '00c90aa180ff9f8b20a75db1e5c52804fdc34ca2c08169070169a32cbfdebf8a', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113606, hash: '4a0238c08d29fd843c289c7f4dce4412e31fcdde2ce263cff4dff95434ea1788', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104348, hash: '1d52045b388634ebce5c89fad3be4b2b71a470f172e60cfb956cd57008810ffd', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107135, hash: '0a98ad8d0ce9b5f1f510e8275d0d79338469171b22b9d13038a659fe2a15880f', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115962, hash: '177a8679d6d72091c355bfe9237d1523a97d7220ce60c365b08990bc148c3791', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115745, hash: '9208902c8b1142dd5ef9c3535754c4b50cfcb67981aa34ffdf3348e52ab881bc', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88104, hash: '6e609a2af1085f9e9452497f22aed79ca25d701b49fbe342df5fca2050e12cd1', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87881, hash: 'b1b17f9b7ff96bba1ae39e54a11e3c8932ac38f2f4c1a9351052bea655e60b9b', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70637, hash: 'c95b8b4b3a760d14d52ecbceea2a6bb1682776d17380b925135017a0fe5545a2', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96692, hash: 'ce285916d5a8d053955f087a89155ccb97ba6eeb0c7d90369c27d4172610b82f', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70120, hash: '0dedd6fac2c9fdabd2bdd5f0ee34c90ec17591a95596266a069ebc9807c4dd11', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 137251, hash: '9fdb7dd1783c54ca497717dd30841fde7bb46c7fe2ea20dc0f3bd9f803a1b33f', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95187, hash: 'cddecf1a76fa58e8b04cc7fe01d73e0e048a138f936357d3af2c54e3683e3323', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107989, hash: 'e81445a39bbc409e9771e3538f40cbefc2b118755729f38a658be83dd8b50563', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95415, hash: '7ad9b385f78c8daeea16ded5da33224178f6ef8537de60163f4bc37e6304684f', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94574, hash: '5df7918685d8082197659abaf168c7819ac15a5caef225ca65bf88938fc3b294', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88220, hash: '1df251594c6867686501b84ea5639ad92ade0397f4ccf708d03b6f59b8201e58', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82626, hash: 'caadad161583977b6627980a792a520d010f5e08cc82baf21c914487df185b58', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104689, hash: '9828c5c277c553ab7b00794f6609cdf5c2caa681b61988b84364d7441d8084fc', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94679, hash: 'bfb6889a0cc1d94811350f4148d04a893cebe0bc36157df8ff07ab19047ffe05', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94600, hash: 'b6e8f49e37a154c30075ff01c411ae42b64c88d3e4c2588f574542c4bd62769b', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119535, hash: '31ab35272b5f8834862936ab6c558149137a98f6d559e5288db649b120e45eee', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103901, hash: '5f0fcc39b069c12c04b7486393f9506e959a868363c6852f6e35b6fba3cda4aa', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107948, hash: '72fa6af4499a9ff7cd7f182c7b271a7e6cd8b720f5cb918d1de410f7d3c38312', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118766, hash: '27031e0ad0e7dd3ba3f8d7c915fbeefd3e6bcdf2c7be2d0cea02a4447eaff3c8', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112413, hash: 'aaf09efd160e16590cb6b61379100a5b878cc8b62bab20c54e86e31ada007887', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 138568, hash: '989a88171e05b97d17ce989ac6b10f0271a53bd0d01a25efac5c814ce4a45515', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 140529, hash: '2ea54f45e2a57f7d95efe3733b5aaeec35658f9642af3502485964fd995fcf14', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 138037, hash: 'df92f5564d857f1367caa353ca937ba80a54cdd6fedc5a180e32df541949dc67', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 138689, hash: '7612228d724f79c9beb94504e93fd8337bdd876ba270c39324f0445c526cb957', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 143584, hash: 'd4d4d662693af31e274aa8f37a78b25322645724b9b704fe17066d2c4906b4c2', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
