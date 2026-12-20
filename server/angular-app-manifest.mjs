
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
      "chunk-CSeSokoa.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-BQwMZHKG.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BQwMZHKG.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CgKlJ4OT.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DHB9XcX_.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Bn1USnHq.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CRemwVFJ.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Begj2ek2.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CluqR6ID.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dtg7_tBb.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D_gr5JP_.js",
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
      "chunk-B9LBJcca.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B9LBJcca.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B9LBJcca.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B9LBJcca.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B9LBJcca.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B9LBJcca.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B9LBJcca.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqTuAU3w.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqTuAU3w.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqTuAU3w.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BqTuAU3w.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqTuAU3w.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqTuAU3w.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CkTxfcxl.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqTuAU3w.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CkTxfcxl.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-SOz9zrsq.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk--yH6DUaE.js",
      "chunk-DtVS5bJN.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Dq4f9Bmk.js",
      "chunk-8thjW1VI.js",
      "chunk-B-Shc0JH.js",
      "chunk-DtVS5bJN.js",
      "chunk-_Lq55Zz_.js"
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
    'index.csr.html': {size: 16302, hash: '7bc6fb76340e78bd0bed39d76aeea63e5d9ef1eb9d606e3a0381a40d5fa7dbf5', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '62e41668f7db9d439f2058cf802830451d10e19a4e95dbcc3b16572c3452d244', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: '29747bca322f5a6718feb9f2b175dc9c79bd2de4d39a91f1767c0846f566c138', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: 'bebcb798ae0f92b0a8d4eb6eaf5d02f6e4c1ff0702849015d8eb203a3510bf4b', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: 'f267ab06e2e0ab9f93bf8317933f3d510e536f1d14b823d0560a9a4262dcbb6b', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '5b7a7c51a6ba1ffdf15fdf3ba0765f65fbeed33dcdf426006bb3bc9c4407b796', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'b4ac8e8bc9a9d63fa866560a36a3d6ccb2d166e8b27677abdf3aa0f61791e03c', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: 'b267586419cfbccf8ecec1f154c01913f98703196378b58a7e162e68d61374f0', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: '686ea9f4bdf6bf28a9cf8e863235afd0bfa177e29b0f2d239f082ca9df1babb3', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '92b0c694444401321c36f6cd387d6bac5f8d24f329df6f642b0dbf14421989fa', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: '45af8485c49354a37eef89ea5f0465316acef859effa9298fcc9ee4b578ab8fe', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: 'ea4961a461220a0ab26b790ac4a6a6bb36df3a59208343a3f7a7b25f73a03f73', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '18ce768fcc69b439cabf5cc3e4a17e50d7763e48d414a4fe150c3a64642a4c75', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '4c040c55c7c5e9824f13c9108b5219e15c905fd00b28cf50f993bdaee5b531db', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'e6d174145228d4554e230d5d54cf32f65ce061796573758a27398763303e1736', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '3ebfca013129ac083f1960f835e7b7a7856def21e9ba24919fa006cb3245c23a', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'd45845e5281fef036edeb933c19c29388605d482e036456ebb3e37ddb72a9336', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '2ed1a2b51bc28742b2ccd3122f76b73bc471fec2effddb0435bb9cfa242c7720', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '431e6d9276f525b123c548dccbbc03ad6db0d005bf6708e41e6190c0f0832aea', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'a9509981dcf0b6af6e29781745013685b09b15ec71b724c9d575a7c21e80cf46', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'a0b4c7606fd36aff6eda10a344c87867c1b59802d3dfa19ea23ad010d6c2bf17', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: 'b12e8424569b1578c0e84ff409253a4385163f5f83365888f995190cbe55a663', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: 'ab95d7e69b8db06749cc9322100af04b62e6bcbab1fd8c8efb3a3333d60b1147', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: 'df1e5cc3cef4f642ecfb965973b46cb1680ef7377e17ececc70724177d82c856', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '452d3d5f618d9f4093c2dfded43354883c7a643bc5d2771343a079bf66a0a21e', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '11d4c22f0e12639367b8f29a4a0fc0e207e20c20688c0cc464eb97be03a24c2a', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '03c52ea8a6d42caaa722361c4829534ea370e6a3d863d7696ff4e53bc953fdf3', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: '4bcfd4c6b851ec16a75067432e58ffe23e6ae66c29d11ab590aa5c6c89de1f88', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: '11dbadcb9dfe81b138f1cfce6ff494a1377fded4bd4a8f7ec1c53156c047dec7', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: '1ce214c7df3c3f8e992dac802add93361c2d190affc75219bba5487ce434d7af', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: 'edbf9e24594fde5baf1f3c9f23ad31945a102070d087782913a077ff07eb76f4', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: '6564d761e8f51d7c021d330a3c1af408c0e9e8a96808ff8a33900f11727ffa94', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: 'ce4603b155357b4f4bbbbcf24908ca877916ea6ea3850ae0d6bd4280c77b4af2', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: 'cee3c48ee82f06f607deeb2fdcc49522d29dcf6a59cb0a3bb1b68ba2877574c0', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70952, hash: '34a3081e8ed895dc82bb38227f3b79e39d0378fcd1c4753e2067163d5cedbc5e', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97008, hash: '72f5852be3ce928f217733996f74d4ae1c107f484d14e15f1adb373b2bd11b58', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70432, hash: '16dcba67d934aa30eb19af06f99889eb2abbbd7c6cde3a4988b5856b123cd1f8', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140601, hash: '65659c478b3346285fea3c50b694798d53317b26cf6ab063b3414652e32b9119', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '369e80401b47ddc074e8dd518b16caaa9ef5b49cc84abdb336c6fa304c28ea5a', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: 'b0b753e6aa90755a9f42e4ea6b06a0118888106e3bca823b66971a68ce33743d', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: '078400bc3262651186d3c967020807e3ab78a211dfcac89a00591682ad37edf1', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: 'df551e2cc71cb05832dc2dd7fc9d850aa67a21368f86c8b8b39a06d9bd5b478c', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96884, hash: '26fdb9f9cfe18e3bcb55a84b37bf133ceb3dc8f8f25d5b3f5b010c73e2f6f022', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89239, hash: '0f67dfcdb8e17c0676893b7b06ad7c6ae65496ade9787d6189e8dd62a706c647', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '7f423a76b0df3dd37c59f457963f987efb5eb860c965dc84383509877c6c21e4', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '08e1c610a80151c2c6a04cf0123d6ef05053bded00282327fa9ac3ec06f2f951', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'f79d93e66d3f2af1dbb742e739bd6e9ffa6851683b225c0a68f9a2954cfc807d', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119626, hash: '3773f284a7f5fae081953a042f1a5f0abb29f53d8fcbd8d3f80dc08584947807', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104105, hash: '45c19168d6b605ab74efbac9c6785b4d02d5599fae94d9918cce6456dcea4072', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108115, hash: '5879b4b4efc2d43d2857cad0b7160a6e1029fd35bb13f1f0253015cd321c1256', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118873, hash: 'c8479803cc89392766124e9985b83c42a3984a0325a30c30d2899686364047da', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112590, hash: 'ffce13c726b13630af23ae298d86ca888c71f84401a4c9e602cc4be81bbb7928', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144566, hash: '18d25a9c4863d9bd8e4f786472ac6e717a1baa9b391b1f470c33b9b34b6b985a', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143902, hash: 'b1ae4d9d9d60fc0895e621b79850c18ac5c51337d5540b16df593f698b1f5024', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144174, hash: 'e244d91edcbb5ac8bd383de2aebddd5aeb8c6ab7dd1b494bf3f14c1a62e9cbba', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146186, hash: 'ea1db2f422f7facebd28cc6ad9c3016f90f4f8c057ffe6c57716fa99b4ab0a91', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149077, hash: '90bc6f2c98eeb7f7addfcab93a5904d695733d19ce1957ef45673c311fa50041', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
