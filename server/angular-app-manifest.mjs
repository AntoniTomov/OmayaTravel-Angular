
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
      "chunk-BFPyBLbw.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-PvfaWz9m.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-PvfaWz9m.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BjBpXIMg.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D4uB5d8u.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CmZeUZkA.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C5jXRE9S.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BbsKMZuN.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-zeTqnQp_.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D-VCyOON.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BvFeWleA.js",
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
      "chunk-BewqwVyA.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BewqwVyA.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BewqwVyA.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BewqwVyA.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BewqwVyA.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BewqwVyA.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BewqwVyA.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DVu50u2s.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DVu50u2s.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DVu50u2s.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DVu50u2s.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DVu50u2s.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DVu50u2s.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D847c6lQ.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DVu50u2s.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D847c6lQ.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-ClbpxjgB.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-D1Af8eYb.js",
      "chunk-CF24Q4An.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cst9fdBq.js",
      "chunk-BRYKKD0T.js",
      "chunk-D19WWCc5.js",
      "chunk-CF24Q4An.js",
      "chunk-C5PQBzsa.js"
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
    'index.csr.html': {size: 16302, hash: 'c1a4e25b1fd84a5ad55030f2e2f963883eadf8a1ad24578ff4f3c88d1379d139', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '23ea633f63a94fe9095fdfae2c9b788562f0a50f79dbc0a6e8e96cc799e4f5f7', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 81362, hash: '9537fbf98191e5190780f99befe188be206fe72db8bf14763d86f34732b229b5', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: '3a472b64047648b024c03c3d194460cc02eff2843873a938b697fe91aa310814', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: '6349b9270ff36e195b51631b6543c1ca3c5c2a666ba3dbd63ce69df681648253', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: '67813484221919b1728c8f52406c7480a071a7a77f10f229644b08b969f24886', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: 'aecb058d028cdddd7e25543ca8b5aaf076769047872eee2ee9532e48abecdeb8', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 115738, hash: '6a963e638dce0b8f9aee1b96860b30681e43a795ecfa3666daaa1373a6e057ab', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: '231307c7a9dcb437ce7606f97de5be0184c324a479696dafd59d20e0c0810442', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: 'b944c9574d9eef1e4e028075036b8617eb78ee469a0cb8d2ae038b494b3ae67e', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: 'b9111c6c77eabd97d0f95bc35cfcd4d8db36389693b800760b52f1cdef6651c1', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: 'd9e0d75fb5056f2c9e8c8704f523c9c18d6aa5c1e941036791d10b31eb147d2e', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: '1ca783cff7abab0ab39bf48f2b32d1f5c5f6614bc200bb44835cc80b587e190c', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95266, hash: '68ad888c042f178d5fe8878d1a5daf6c246cfd570baf2293dd7747552384b5e9', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 96028, hash: 'f6f423e8b683f31481cf74d2fb2733fd0896eae6aec56b1e979d66503cf8f07d', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97251, hash: 'c498093ba7f3266125309f6134f607fa564ea3d9ac93e1e8a6447ff79c1fb6d0', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104726, hash: '43fd9a792ca2989fae6c95e4a8d740fed5b9a0a7ee1fbcc416c8a95d5022c337', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: '9f1a5aeae81175037511cbf7583db068886623d72e62e06c926d7f83d4b73225', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: '765517a09532001e27e99b23b3f3cd6a8768e629e4eee0a4ecd15ebd68df0819', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: '1980b4a9d0a6facd1affc84dbbbeeb0c57877efec6a4f16159f0e64b9fb864a3', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119961, hash: '553a3145102ef1d61648daef2d4517a8838f41d1835b4f5e3e0ca13187723339', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119759, hash: 'd54e8fc2d226e0ce53cfd3eeac00cc68d391d9355de630e652cf4f9075df8611', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153506, hash: '0b9ad4662ddcee06f16e1b4807566fad2d89bb97f4936da38d18ede81e8bad8b', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152870, hash: '45f4dfd142168d9ad2691c87e4fcea488610984e44fc1acf32e3b18935359615', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148351, hash: 'a837a171fde84e461c120a3ac6adf59dd3033f8ea4370c5a0f264f13bc30e38d', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151760, hash: '6da2a79e382c360f481a1e7af75ca241044619f6d5a2f1d8de55c0c5e99adef0', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148724, hash: '497837ae31bdada99104b06b5a866b954d6628d3babd49c09de3aa9f33e891f8', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: '3eb047e85bfb7414596cc5611519aa16bbd06e532b44481bfef66d5153b20e87', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: '79ec4333116e19d5dd322dd17ad127bcf8952c545acd0c48c29ea07df9ecf718', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '5d261b5feb04080858de1c054075f9cd543254ffddd17a1579fbe82f0b0211c7', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: 'c654836d149685773dbdc52edd914d2afcc7a99e23f98e6d59dab7f6862f927a', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: 'e2edd4b7923e281cadef6b4b638c10053475d790dce17e0b45298b7e6ff70c1c', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92101, hash: '16a1a7ac4e2b3dfed975d07cba60dee2e016a1e9be7a7da06a33dcd085eb461a', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91878, hash: '14f514d32ee0528db7bd768fac9dc79913bcfe61b9859845ba59c2e8ee2d5871', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74627, hash: 'ac9359a37ca7113d19336e888ccb93d67f28c1606e73612b1b84eab695f4f0d2', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100696, hash: '668d7c75db06a1a441f5fe154c664aef1902924d872d8d0092ed09f4ad78ce00', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74105, hash: 'c8e95ec6c43eac92f4a407d708b8fea550fdc8fdcfffb7adcf7f9af2327380f0', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144528, hash: '31d7a2bb016fde90d7b7c1362998d8780a3cbf334812bf139362011dd2e65588', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: '9b157d9eb0eaac95fe1ae2d24734dd27fb589a821d5deb9ab4a05a6fc2874f26', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: 'b3eb032f829739e6c0a25947c35a637378f2bd8b3a3e23bf6449663768cdca87', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: '36c6f3d46aeedb282ce9b1f4a5f7f0dcd89854829341aad0e926f2d530f7ce30', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: 'c3d1af1fb9d9b7c9410356702be59e142a57dddbd9f9262367b77eb377c7b750', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100642, hash: 'c104c9229085e6871d2c170c3d754cff90307d1fbcbab3cb5a2014ceb06c4292', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 92969, hash: 'db1746e674962372cc13893387a7df0530e760b41caeafd54d06ae51deb8f7fa', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108652, hash: 'b595d5577b2cfddabcc1d64c1537ff9cae358484704395cb4085d846bbda2e8b', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98649, hash: 'd6ab5dd8e15b97f860d45377c34752b68082193001fc8e5ab84261fecacbb970', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98570, hash: 'f93b5c01028ca2a0c9f48c4a92ea06b2da7afbd5db49e91ae8006534bd0fa6ee', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123344, hash: '9d10d4dde1cbf501dc0330e2c8c36988c57363e9611dfa421c3275fa7b82dfbc', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107778, hash: 'd48368e3762ff11b6b3598ef314735dc06a671e78a8ec51782cbc0fead3e93ff', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111788, hash: 'bcfccdef0a546369aa9f95037c71d8d78891b7e569c27ebe61a1c932390c97f7', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122576, hash: 'd99593784b40f6c3859dc9bb5dc0a1a073b2d189b45553cf853e690456118d9c', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116261, hash: 'e5886647eec2841fae863227afb9b4d04bec5e6e7bc22b86d93ce5f4a91a60f8', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148489, hash: 'd48d167ac0149e70818bc14bc0ec6c8a7105e95e68cd261f93a7379450f46ec0', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147806, hash: 'f64c02cf9dd6e66de6f281a64aa1295a9be3caf07a0c8a7d83973526cecbbcd9', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148102, hash: 'b672adb4389aa6159fb63f1e6cbd11e9b17828dbea3e97b404bcf5a3ee504f1d', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150104, hash: '571ea9c87d94c9732ffb89e619ad803922db97953e772da9a8df8c4eef57233a', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 152989, hash: '3ea818fd30d661303c9e56e96a82c34bbc592b00af6bd7ff8c0a3710c269dfbf', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
