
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
      "chunk-hmrXRm5c.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-1NFx-M1r.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-1NFx-M1r.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dk466QwS.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C8CNXknJ.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C_dzhiHi.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bl3Hog8L.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TmmpawRs.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B-HQ0EDc.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B95n1AG3.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BkZDZgAl.js",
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
      "chunk-HqlpmxmV.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HqlpmxmV.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HqlpmxmV.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HqlpmxmV.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HqlpmxmV.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HqlpmxmV.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HqlpmxmV.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BW0MOI3v.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BW0MOI3v.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BW0MOI3v.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BW0MOI3v.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BW0MOI3v.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BhwKFrET.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BW0MOI3v.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BhwKFrET.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B3AY7RtW.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-_N8pyqEz.js",
      "chunk-Dt7TiWsM.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BUm3nY6x.js",
      "chunk-4rdY6B_6.js",
      "chunk-Q4FlHwLo.js",
      "chunk-Dt7TiWsM.js",
      "chunk-BjFjvJnf.js"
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
    'index.csr.html': {size: 16302, hash: 'b8f5821db3f87e2d19eab47735764fe1c50901471fb337a14c72ede8f272bb9d', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: 'e1f62409d1f78b04dfbeb446fa2ddb5d78255f1e6ce1b81c8c52a398fee90d47', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 81730, hash: '97fc3b6895eda229c6e82d16cfc60988d446c07f51528a308d837d0e75e39396', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 82345, hash: 'b6c0e10f3495b1f5e1fc9455fb97f4555fd4e25412f3e59f613b8a555e97cba6', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 85660, hash: 'c0e85af7a1fa1e7e5de8a655bd31826f3a436f4c55d077d62172c9c550868353', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 84166, hash: '26da4a0ca9fd65390b58e6ca1cf74da24df86773faeb9408aed58b1e4115b515', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 90220, hash: '5a835c9c7c53afaf9e003484bc0938b1effef3c891bca2a5ea6280f0179906ef', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77369, hash: '2380e2be2120533473bbcb7f9a97b679890046884543a9289e454fafb41e112b', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 76792, hash: 'cf2978f424d6051fd23406a4dd15bca632b4dc0cc684742bb09695b0c3ed0193', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 74710, hash: 'dbb8a460f6a2607447e69b597a78cc467f8cd2f2f4be58187c690948cd828ee0', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67465, hash: '6d654556e8a205250d59e2220ff0fea4ef738416336b3c28a19fd2768c39b0e2', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80574, hash: 'b3d121a9dae889d4646d085e115e4901acffa10fac9ddcea550bebf189796507', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111664, hash: 'e95f118b22010278ff1dcb62fcf4953618d709e59b954e9ccb6f95983d143de6', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80212, hash: '062dfa0ccce50ba25267c55baa5b6a628fe70e1865b2cb9819ac67bb12efc824', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99651, hash: '5eae8fc396b18dbc072f2b93753871268153ed8348959948918a905abbff09e0', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67495, hash: '5e020acba0116ae80d16d44f6f822e18e2dc3b2c2606808dd47aba20f3232205', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83521, hash: '995d943c999fb8e2509419cc0a84279f3a43d6cd1270dc4d5804baae97ad73cc', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 141239, hash: '754348b6a0e0f4e2f177c188e25206b7b42909c55bf1619506c1af2cb0e432af', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 140603, hash: 'b78bb4e762631355aeed40c41352b8ba30c0507b1b730fa922a27111aec87ad2', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 138147, hash: '5736e5987bb940cd9da2b09637466de6bad3f81b126ea5c7196d4cb38f644f90', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 138826, hash: 'e70e0cb42d2e1c4790d6536ff89f12ce969a4a7b1f6be97e2f3182f9a01634c7', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 134389, hash: '226134d25dbf79d4ea251837e22a8e3a4f163cbb5da9cd9b3abe7c3a064acfbc', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113595, hash: '54cf90c317684d8defbfd71e5040b48391af4cd5e7c192155118379789b499cd', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104337, hash: 'e26399e592d26a7d3a249b8a728fb517f0008e1ac50aaff11552c33b4e7e293a', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107124, hash: '7d408b2564e0700ad4e67402d6a28e88f3145437a4c0ff667a8f654fd91ab7eb', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 115951, hash: '48a2e8de7fa2a74353e37fe0a5afa3baafed92926bcf4d0402280031bfc211e0', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 115734, hash: 'b5109d80016dcf1072229e2a890472dbb09fb0f5223f779f92742f7d185e1827', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68295, hash: 'ac173b6965662e66ebc4aab4f6d9ffd2010557d9a5953aeaa9a2ab2e73321d5f', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67565, hash: '12e7c0ae6a3c37f4039d77d6a57d18b7a189d1eaf77a5ba2d6ce7d61984c2744', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 77864, hash: '6fd3f81830235f9146bccf0075e053df707264c1ca68392535ff04779e9453d3', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76633, hash: '9376962e386ffa0b7e1cc9a7264a47905ef6ae96e22a1fcb6dae3517f35134ee', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83330, hash: '928b46b27206c2611ff9f8207d5204bf5af1f3f3c1aada4143b23287a1f59e74', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88060, hash: '0e72e1f830a5ec98d23d6e9fe91500dde1b179856084f2434ca1edd9912157b4', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 87837, hash: 'cb9ade00f877b57caafc35bb97120b2e2ca22f794732b6e301c8e1ad01457ad8', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70634, hash: '542667db5c5f0718ea3081431ee5f715530814c3fb353800fa4577422ba24513', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 96626, hash: '31c9f308c76facbea3e6cd0f980b2574cdfee017a9837ddf4fa5410e16ea02fe', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70112, hash: '4176414f45c441c4285e323e651375a0d10f2121713de7fb90d76e9d50c0ed33', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 134425, hash: 'e976d93c845f70b5d4a65216282f97fa2ee49e571005acbe013b2682404bcdb1', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95117, hash: '99ebc3db2fc99b02d08800773cb8533e5ab47bc2c53a56d277aa95d35631e691', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 107826, hash: '549a1bd0d5e055d53f479b475806a7083c7e690ac591cb4935ebc6fbd122b1a9', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95330, hash: '4394b9221b08ab02c8923178b8e34afe9bc563e3b9351eb035f104f1e63ce5f8', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94504, hash: '89e7d53da953f10ca92f64d6325924002a7a6b58005bbdb45249eed959934221', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 88209, hash: '689552ffcefc611fad461d57a7a905f44533d96a678a5f878a2947e41c2a3e9a', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 82615, hash: '21376e3a590e32e71e5224329da07fcee1766c9e0f523dfa7439ce1ea0214fb5', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 104558, hash: 'd77f59f7568a09b3ae462f2d43bd33116966a40359b603c7841b06ff5f71c607', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94593, hash: 'aedcd98e8b8ce51e8b3059e6e418a8317aceb63152e89aba4cf10b6ae3302f3d', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94514, hash: '39c64edfa2c1896571840bb97aeceeecc57fc9aa03f6040310f07836d51124c4', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119606, hash: '3ab05c8e89c704988ce4596b2926116e93b0450daa8d508f008c794d81dc4fa5', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 103941, hash: '0e668601878df4960e5b54fcc77fce09d9418c9b91c1822c3f35d354820719ae', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108003, hash: 'ac62bb423709ef87f7a19bb31f08b3bdc04f5994b9a644e0c1e54fb063bc8978', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118837, hash: '01f2b75ce43a2606599509abb9ad7ed37ff4bfe2121055de67566a26994db046', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112465, hash: 'c86459006b7a1568a76ef297d268b461cce5406b888bb387ba4d838f5ad5362b', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 135750, hash: 'c49320b529e8fe8cf3c862bf18d114d2b52b11c6f0403de451ac685ff687dc0e', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 137679, hash: '40f39fcaa8054959487548a1b1f66a246634303d6727704cccb1cb16b193b6f3', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 135224, hash: '646051b3356abd299ed1101930134b6eb9f977a98d52b4ae26f6918557aca355', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 135873, hash: 'e93327dc8d28a90cef85fbddada2ca9fe3a750313ca8510c440bf9ab17bac8d3', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 140794, hash: '847fc894f54b320e423fc984ddcb48f00ef2f54c2da151b4c0f87be26f0788eb', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-YRB5OAQZ.css': {size: 14437, hash: 'Jqv395uo1e8', text: () => import('./assets-chunks/styles-YRB5OAQZ_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
