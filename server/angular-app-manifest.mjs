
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
      "chunk-vcOf0DQ1.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-BlI9Rkhs.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BlI9Rkhs.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D2tICOQM.js",
      "chunk-B3JPfn4U.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CAX9tGHn.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DFPtjuvZ.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DBhJpuzi.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-9Zk_KnOR.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DoRu7ycQ.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C-yv8-zm.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-s9B8H__0.js",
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
      "chunk-DSzHKVug.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSzHKVug.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSzHKVug.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSzHKVug.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSzHKVug.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSzHKVug.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSzHKVug.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C73jLDin.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C73jLDin.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C73jLDin.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-C73jLDin.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C73jLDin.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C73jLDin.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-J9H6dIOe.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C73jLDin.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-J9H6dIOe.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-D7jQkGC2.js",
      "chunk-D4SdX7bh.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-0lkbPY2m.js",
      "chunk-B3JPfn4U.js",
      "chunk-Dtltq1te.js",
      "chunk-DniRBze0.js",
      "chunk-DHSz8-ew.js"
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
    'index.csr.html': {size: 16302, hash: '5eddc45bd7b9dd449032cbb9ce8afa679f92d08755404e53aedd273d815e1319', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'e48d678a4a7bc4ac3769bbe2d0540d06c95d0131ba3e80e410e3074661ac101f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: '8395c8ce669193f39cfd8093b0e0bce569aad335ae0677568918ef88be7c743b', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 88074, hash: 'e783e913522ccd47f51b29c3d375a0c7f1447fcb1879f13a72f6043a192f4998', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 88752, hash: '743ddf8d83eca4f441392ada77b2e1a05c01425a078d4bbc19bbf1684a0a9159', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 90039, hash: '987b72e0f0ae815303b6a868f295f8c6a18bf78171d4b6aca05eeb74e9022bd1', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 97442, hash: '239a78a26504e7d986e5cdac599e445dcd7c8510bd4a9b8d685e88188ded835e', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'f19fef4f27102e0d6fde29cceacf3e7387e17e4ff8edd1f83b305202b3f148e0', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: 'e4d01648fa777cfeaa58aeb857c558ede6710d367f6ed76c0618c78080136c85', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '7ea8a5aa42eb5787b4b20b61ad67396c175d97b80ea324e73a5e1938f854dd57', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '21218806de25eccf1dcf9cce8e9414d208b7704a4c4c21be432813352a2f909e', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'e964a01d748c8d54729501217414c9af0303b93e7e6bbe55cfef195fb206d8bd', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: 'bc5adb783296f7fe27127c921bdc4ab002b3473f64ee0229708d69da38cbcca7', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '74c5d702297e69ae80875ae3aefde579d0535200d7a24531b5f73448ca9c5c03', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'eaeaa4de1b885d13538db52416272ec7ba0d625aeb90157489673231f4feb724', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: 'bdfcbe52a31b07caaccd3a0f357647bc44994f18cebd0feec3bb7cec5fd4a12f', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'ace83e1119a37d54cef0522f8ee2bae2d741f6bc0db43c5751ffdd57225fe1d3', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '800d9deb6013c3bf7849f199666aa7f94ea31abf6b48222b49925046af2d3f44', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '37599577d4096584715afa4a6a52a0b0e740e95b647d43935f91f72e464f0ed3', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '6b60b843713d1282053727d81819e81fae24f97f84b2974487b9bc885ed49557', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'd8d6bcbb12ab2357299122e12bac429bb32edaa76163ee0cdfe5f991d015c9a6', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '9fa72c9b194a7800416499c7fe364289fd2e08a032f991c8bc21807bded1781f', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '12ab9859f29e9fc5b4ef4ee32cd1bd70a80e75dd2e8b42d0eb23d9035a87c6f0', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '859c29cbf4d743d064f55f3aa428666afd8bfc4d32668b78639c09dae045ed7b', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'bff5d697ba8dc4dcc86791baaaac606e8bf08baa52ae7fad3acf659aecd70553', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'efac20a6d695ca53a7abc0edbcbbb2294eec9ce94a266ceac0f69fb22d725ae9', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: 'a7b61fdc5da1bf85e46b46dfe12c34718692260c238cf250c09fd4e7b75af8c1', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149520, hash: '4bec1670d3f5c4d0b868f12c0d469d987b092e40f81e4e18242e2366d44f5c70', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148884, hash: '5de737cafb1cfc6394ed487be86c6d3a56ee315149f12795e039d1c0d19cbd94', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144372, hash: 'dd8c9c91fae4375538e358605a1f64e9fd6e255b255993f1384c3c93139c7b6a', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147774, hash: 'd31782d54ac8c4b992fc00ac522371e65b14b6064044b957e3bd5cf77c17465a', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144737, hash: '623e46926d9651b513062459647f3892661b8c95909e1c6e678fe1a3d7bd8437', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '72545a36a729b21121d92a383ebbeeba00da2a70fe0015b15c69b911bc2a8eef', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '5244e9ba4895b3457d89e61c2995fb4091aac2c800fe0ea9b3055cbbfa646544', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: 'cabc5802d2f46f02ccdbf786401d5486bb08b022daac4088a61c717bf958b22f', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: 'c581827f9fa48d6a1ad968114e1a7256152253f424b8d4e596b8135b3b0a49b0', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: 'aedd4d0df66b8fa430b847ed8cc64dd134e7864cd7c9273df2003ca5a7872a8b', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 93422, hash: 'f93b5b4e8a12464a84ed06141f5c975808980b48f80e5a674058cf9d55d680d3', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 85707, hash: 'dc1ae6f08b01bd21929c570e0f6000d88288a13834e53d88bf5c5cad0e03c7ba', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105002, hash: 'baa8118ac256cc97a52bc23894b579dbb9e1d4bfedca37f265c3c514827f4c08', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94991, hash: '5d6557aaeaab3cf55bd2e6b0f99090c3012bc861f0458c492953177a2737fd73', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94912, hash: 'cd55a9d8d566fa0606146f9fbc68db79b388cf5a47038dfe830fedd6487f4065', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140611, hash: '287959d73a0c142f020c34d3ee62bd22c8ec2589bd307b6d74d7aeaa9c429909', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: '7a1b78570ded6e0859f044ab38bbaec8f9323a351aad4dc249d66d26a8d33d1c', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: '3db7dffc46f55bfb2877c95b37d8e77f837f832f686bbd768106f0c917eba8a1', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '097429245af9d444dfd0b6fc54cc56908fbf9002fb2d6532022caa1f7220a4c5', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '9cc8c675f6ea69b9d3ad9b4b3fc58822ea2c75d222336e7973ce973f90f3be71', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119888, hash: 'bdde0d028d8c2abfc2ba23b55715bb81c2624b173d8237844fd2a9f21dfe5a5b', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104236, hash: 'e7fd8a60600a5493e2dc500663d2451747342de77e6e56b31943d2615143bc92', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108292, hash: 'edf3265a6ad369b05182329c197f99dfe23381ca6db6ba4370f9cc858968105d', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119119, hash: 'fbc7675a4700fab912854d3b042805d3de7c7ed8de8d0e0b3c5b595458a9bb23', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112754, hash: 'a35c56416b6704aa638bc0ca6f9726a9823e41b172a5d4aae43db658b1250d41', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144503, hash: 'bae77f7ac507b80bcbbccddfa9925d1765eb1deeee897d69f29db0ca8fb8ce08', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143827, hash: 'ec935b528c601b62aba33dfe5f08f48e8179ce6e61dc7e9c71fc0b61acbf40e5', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144116, hash: '3755703e9d19c964ea5a2cf2fc47859bbabe110b9df0246ca7af865d3aeb8d86', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146117, hash: 'ef018f54e405c30471cee46a9dc185293e6d333ae1ac49c4b168bfe99b606555', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149003, hash: '890ffa49ac80a0d963904155db3b5f1ed87c0c8f5664241c90accc9e3e65728c', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
