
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
      "chunk-CTfZWQ47.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-DhS3Fh5a.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DhS3Fh5a.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-vMXfLtQR.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B6pwOtE9.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUxi4E_N.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B-gYpc6-.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C9CJL57J.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DABaNj2p.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Roe9hmah.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B2rMOXar.js",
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
      "chunk-CIjeo9dT.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIjeo9dT.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIjeo9dT.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIjeo9dT.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIjeo9dT.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIjeo9dT.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIjeo9dT.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Kr8En3Rs.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Kr8En3Rs.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Kr8En3Rs.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Kr8En3Rs.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Kr8En3Rs.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Kr8En3Rs.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzrGwGl3.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Kr8En3Rs.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BzrGwGl3.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B0-J--5r.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-DZDSUASK.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bb-KY9UA.js",
      "chunk-D36aaCAq.js",
      "chunk-evV3_uTc.js",
      "chunk-DSQMlJCL.js",
      "chunk-BAkGDeA-.js"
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
    'index.csr.html': {size: 16302, hash: 'd820a856062b82d546656b861090585592d3b76a5c57893588464286a4fd2d6c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'd4c5dadf0f00927efcd14fbe0b983c8500d2bad51ac6b92c29cd48317c20d717', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77369, hash: '9e8a7ffe77b8cf429f61247b2cb695309e38652792d1dd2717774a4d28a82182', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76792, hash: '25099b817d180f77a5c3351ce031ca5c1011c7adc021a236e10001ce7bab9f77', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74710, hash: '4d2fa470a3e24984ae94220f921294590cd83b9712207e26c553a1c835b9d5cf', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67465, hash: '99cb0de7bc52574fa1da39e067d422ed3daec5e471d272a58df0a6734eaeb563', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80574, hash: '524e46ed781c14e7908034cb095a3bf2eadf1a40e51d59573df2382e88c178d1', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111664, hash: '335461d5918b19f9a7340c65e0ca4bbac0d5c0f334b29bc564616a29ea288b74', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80212, hash: '3c74261aeca26688eec5999421874aacb6b01081adc50bb8d723da44be8b76ac', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99651, hash: '68298fca37220ae7a358aa43db63781f29d92e8e90a69aaecf58228ccd23fd66', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67495, hash: 'cba928358077e8780a48359b5ebbf1e9103cc6f770ed0334592460455ecb2766', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83521, hash: '71015d11e63346c609bd4548de1c926194bfeaa321ae97fef2c574e2a0dd25ac', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81730, hash: 'bbb4596df1b1d1dae39b4d753f2dca8900af72482ef9ee7a1a07f748c0a4636e', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82345, hash: '7085d3d84a679c29e2dd1a9f850a0251f7d226f0698bf75eec42cbd22eda57b9', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85660, hash: '02666441dcc94314e7bf5730ff6408daf3d3eb2824bf33fafb679ac5ea08212b', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84166, hash: '3a2666f2dec798785de43453e7197a46845bd750ae6aaf511d1f77cc35afc290', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90220, hash: '91127772dc334467cc5f28f48bd4b41f6432d32e9f39690749ceda2743665334', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68295, hash: 'c74a12895a76b589add8eabd50692fe2ca4bf8504e2176285311911f68aee9ed', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: 'c31b321a88c6e359924881753c8a7f0e6d0794e577c3af3fe250a14e4f6217a1', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: '5baaf96979210122b97e51eec1af55119ca3ea63260da8edd27f334d7c32abe2', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: 'e1d32d4df986e6f6a40f6f9f7b024084d0690197bf873b964f0147fdffd2969a', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: '033fdf6a5da0cc612bd7bb37957cb53f8970eb29dd9612a50c823f6cdd3f2cb0', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 140439, hash: 'd8160bddb09f3b70b523bd5a7523cf85c7c7e27f814d1bc17b50d65be0fe5461', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 139803, hash: 'dc1cc07eea0c2bdb8dcc90f77306b33206bba047aefd09d9ebf309acc8544fb1', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 137416, hash: '4d9f5ccd838adf5c8615f274228ac0b601706c969afe90721c9d8d29d5225c84', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 138031, hash: 'd4356a4c3a9177068534668c2f6a514da35efb272cc2e2a3812b8e74462ec265', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 133656, hash: 'df8a036bafc977990e9e9a19e004cc886a55bd4672332ac5491435217fa8b467', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: 'f2e44b5763106302838d224db853ba44e26a60242dc9b85016a7e45005212ca9', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: 'f8f42a94923dc356a67aa0ebef70ec0fdae3514ed6153bf02b08642ee31331b6', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: '999b2f82db0d277726440fe8fd92e73a307d5bc6347bc94de63c7509510193dd', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115959, hash: 'df12ef1f88b4915051545f5b60d7dccbe2167d03b78ccb2a5f3cc8b8290423d9', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115748, hash: '431d1c08507b34962523b4b70abda2fd24dec894b9343104c7640c1adb225f4c', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88241, hash: '66661a6830348a6a177c1262a592acec3583e86c037ae4085380fc4f11a0a97f', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82644, hash: '04f2da6f477c990771a4f3aca10b7c5f0b99826e297cb565923a2646546b2f30', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104682, hash: 'c335789abe810131703835336de7a02b7cb269c19c8af19551b4b1ac61326e53', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94671, hash: '49347ee18b1464d0c9ad6854113841ca615fc55190ed52774cfde43974229193', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94592, hash: '84a6b7da75b430a63c7e56af348509afd092817e9c7586dfc1071a23430a8541', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88093, hash: '94c656e3b4760993aeb5549c282bbca69941ff6d55776b3ea2279df22f2a8701', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87870, hash: '74b4f58caa45b7d1dd6759cf1e96bbd79296a171b221ec3e9b4124a344e7a0fe', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70626, hash: 'b0ccd9e5699a3da897a432b95d3ab2ac20d3c4d075eacc190e5b262b1b223d54', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96681, hash: 'c640987d4d887b430e315716830e91c095fcbd997d037f548d1e16d351eb137e', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70109, hash: '7dc4b6c14902cd9dae39712088c0ca3da1e4ca74e5ec9ff99a0c796d03fc0c92', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 133595, hash: 'b0dd0c0815fa974dd0b1a00b19121db76b4c276b3246e07dc1c94f14398ccb00', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95192, hash: '032d858bad98612377893a9f6620af242ddd556c6c6cdbdc1fbddeb40ce84cf4', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108022, hash: '6e5ac5e0fe72200393dcc38bc041a71b225782c371d1e8ea60837549cffb6691', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95424, hash: 'e865236c789a821a933a31a4e34b6696b102a40758bb2da0ee931fe322d3cad1', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94579, hash: 'e7d297adfe1c5d14e172797d174a67895ef5a227d43b0a08448f2a83052a57e2', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119324, hash: '2ffd2e9f69644c637ec85e2c137c1e53530d66e83f77f92af3f6aa4386651f3e', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103785, hash: 'c071efea1781bc1598bbe5194fe07069e056c43dc47dcee2464ee1db46209a7e', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 107795, hash: 'e180c2675ca66f5f6afea19ccecbbbb075b967e137d6063b3a4e62f7af777064', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118565, hash: '4202fe86bcf7f2193ffa012a1002fd8b30e8f3582c9137c4050e681d71a1e806', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112268, hash: '3bafd9084e76c01213038a6496b499c7e0eb85879fced4fd6a93545f3291fc69', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 134945, hash: '98e375865e5dc1d721eed1ce4e4740fc5a5398d5b8509162aece0feca4dbc165', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 136904, hash: '9aa212e4f0cb9636d9f672ddf7785738743c0542b92a89ce1317971dff23237a', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 134415, hash: '22d883c21054587f44930cea062a6635e2ca88bda4dfdbb240f4078e9d9f6293', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 135052, hash: '0b7122bcf5cc33a79bcdd964fa85c127da0b0b63d46484b45be313867f63165c', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 139952, hash: '375b5d2dffcd1369fdfa4a8985e1c2f71ab6f74a3a75f52a47eba4ce9b9b6e33', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-YRB5OAQZ.css': {size: 14437, hash: 'Jqv395uo1e8', text: () => import('./assets-chunks/styles-YRB5OAQZ_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
