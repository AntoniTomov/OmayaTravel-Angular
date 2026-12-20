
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
    'index.html': {size: 111986, hash: '18ce768fcc69b439cabf5cc3e4a17e50d7763e48d414a4fe150c3a64642a4c75', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: '4c040c55c7c5e9824f13c9108b5219e15c905fd00b28cf50f993bdaee5b531db', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'e6d174145228d4554e230d5d54cf32f65ce061796573758a27398763303e1736', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: '3ebfca013129ac083f1960f835e7b7a7856def21e9ba24919fa006cb3245c23a', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'd45845e5281fef036edeb933c19c29388605d482e036456ebb3e37ddb72a9336', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: 'b267586419cfbccf8ecec1f154c01913f98703196378b58a7e162e68d61374f0', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: '686ea9f4bdf6bf28a9cf8e863235afd0bfa177e29b0f2d239f082ca9df1babb3', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: '92b0c694444401321c36f6cd387d6bac5f8d24f329df6f642b0dbf14421989fa', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: '45af8485c49354a37eef89ea5f0465316acef859effa9298fcc9ee4b578ab8fe', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: 'ea4961a461220a0ab26b790ac4a6a6bb36df3a59208343a3f7a7b25f73a03f73', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: '29747bca322f5a6718feb9f2b175dc9c79bd2de4d39a91f1767c0846f566c138', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: 'bebcb798ae0f92b0a8d4eb6eaf5d02f6e4c1ff0702849015d8eb203a3510bf4b', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: 'f267ab06e2e0ab9f93bf8317933f3d510e536f1d14b823d0560a9a4262dcbb6b', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '5b7a7c51a6ba1ffdf15fdf3ba0765f65fbeed33dcdf426006bb3bc9c4407b796', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: 'b4ac8e8bc9a9d63fa866560a36a3d6ccb2d166e8b27677abdf3aa0f61791e03c', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '4de306142b61ed5f9bfad22b5f056fe3e2e50dd5595278824e0a4f32658a13fe', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '8a3567e13839573acf721680391a89822eedd71e36b9b1742b6e21c209963e97', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: 'bdd2d4d25186e3d390a875c18340c7fc6002e10e3371b71f66e534a495c0ce74', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: 'd8bfe4a745e08fbb631feb56a8e575604cd92e0f499c8cc5045c4f2f99479fec', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '1a60861be1e4c3f56d6b62de0ec99265249dbb6a983f1a746a789afc2745d3d5', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '2ed1a2b51bc28742b2ccd3122f76b73bc471fec2effddb0435bb9cfa242c7720', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '431e6d9276f525b123c548dccbbc03ad6db0d005bf6708e41e6190c0f0832aea', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'a9509981dcf0b6af6e29781745013685b09b15ec71b724c9d575a7c21e80cf46', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'a0b4c7606fd36aff6eda10a344c87867c1b59802d3dfa19ea23ad010d6c2bf17', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: 'b12e8424569b1578c0e84ff409253a4385163f5f83365888f995190cbe55a663', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149564, hash: '16d86a1ae8f684b6e72576de48e357ffece9e9bd8bdc692577af8288fcc7405f', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148928, hash: '45f4428661b6c43b8b3c84db23da6579b0f3aa3209e317e40b45f27694e84dff', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144408, hash: '01702352a19dfa612fb0fd565ea630ddde620ebb2d25aa4242fb222c15d2ee2e', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147818, hash: '7ff9a937e310af5f6868c5c3c2425a202bc9d490a781fa84e1f9f3cfa56710fa', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144782, hash: '9f99c7197cd61dd211d0a35d1caa2a20f5ba4b4c7b10ba002340c35169e09a2d', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '405be6ca009eef8c7df97330cc1d7bac9d6df9842256380084b067d59f9e5854', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '544ddf3f390bee674e07284f2fa00eb0c84eebe109692b57f7918754ad9e2c0d', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: '80d33cc44ae0a15b173c2830cd13471559d309c8da35299ddc286b45699b9bf6', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '8c54cdd5d9769a339eac4f40bbbfcd5c97310be88e89d6c39c2bbaa3aec48785', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '3a89be963d8330b58aa829fbe4ea73ce9c4e7ffef647fec8d3ae161469963f0f', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140608, hash: 'a41e18505e72c08b2aa3b4a3027ba01720f7f4597fc2e55ba30960de3d1dbf14', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95439, hash: '8ceb8f14706c24150d7ba754cf5f9e4ffa7ae83059383247661446ba98fe73aa', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108148, hash: '5b2bc8b996478d729436939cd118e00519b981e731468888d8d922c503ada7de', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95652, hash: '723446b04ee02dadf2e35210cc8f9a4e2ec8e90d94139f1d765939475cafaba0', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94826, hash: '5452ed5ab26b712190f2370a235e629dc8dec2c7703ad77f5ae86af65eae7cd9', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96892, hash: '7c04e500f526dadc55e158c1446c14a9ae5834752863cde8f9ded973d81d95f5', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89240, hash: '843fe3f79ad9c15689bcf082e6df2466bf34666f8d38c302cd19f910b5553d22', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: 'c57e9a06f8464de1bd609d7f87e4b2cb6687e1db6fcb54fc65bddefd0843d266', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '1e425bc0d463a05dccabf0f718ef6c54b2b9a0fce946f9a156aaf280767ebe25', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'd61434d79fdf23907a2589f2d0722771f89aa65bb2925f2cb6fb363a34ee6923', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119648, hash: '6f2a815e8db5fdb525bee42913bfaca3a013b1973423c743936671afe1a226bc', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104125, hash: '90f197d4f7ead67d9e1f8136cdadfd987fa416a530cdc0f7ee57a7c49711406f', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108139, hash: 'ced96d6a0cf6e27a9beea27b17d87a64fb9ae405ec8a0a135e055cc48ed9c364', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118893, hash: '198444ae78948ae595b68eef8bd7e2e92d1104dc02340e33b3c451d9888b3170', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112614, hash: 'c3c3ee9c95e0ef6e2c73e5911fb176b694ffd8f1132c6580e870ab38861d28e4', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144572, hash: '44172c776bfa8a541fb8465c4527d14a2c40b9257702c4aa99d47192266d50be', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143909, hash: 'ef845671e44c3cf8cff5f7e2cfc22a8e0c53763e56d17750b833714c5a233ef7', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144174, hash: 'bd4e4c8d6271297563b1e4cde91840d64318a14cb648ae27f094e2fd32cdc53f', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146185, hash: 'f39fda014b17ea4970984ad55e7ce8c386be2b341423594174bd8753de016608', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149077, hash: 'c5d8fb1956ca67e235a3269a7a5b86dcb2b9928b7ab58ed37ccbfcbbde01197f', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
