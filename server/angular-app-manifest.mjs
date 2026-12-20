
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
      "chunk-Bg7z_W2g.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-CXZwl2ac.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CXZwl2ac.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CIAJPCN4.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C-IyXQN7.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C3Es7Lr_.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-k1jjAdIP.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BEElPhhe.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DkjOwEZh.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BMtW--Oy.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-jHE1amKz.js",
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
      "chunk-BILNM-l9.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BILNM-l9.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BILNM-l9.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BILNM-l9.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BILNM-l9.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BILNM-l9.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BILNM-l9.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ls8IKxRW.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ls8IKxRW.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ls8IKxRW.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-ls8IKxRW.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ls8IKxRW.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ls8IKxRW.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWtndn4M.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ls8IKxRW.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CWtndn4M.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BTKD3mE5.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-DObIeRIx.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cpn1A75_.js",
      "chunk-B4kGdRKz.js",
      "chunk-C83BvLkv.js",
      "chunk-tf1AsAnx.js",
      "chunk-CA11HQUY.js"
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
    'index.csr.html': {size: 16302, hash: '7b707cb4d3b263b39ae2c48c7605489fa552a0a0a9bc9a88dceea807a31649dc', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '8d33f249ba4035709e0f69f016d948d27c4c240f3f933bf67a95fec0c32cf280', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'b0d4fd01a571ab09780471c3a3b89257da498a4c21e2f4ecd66ffcd1f06161a3', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: 'b206d4f4d5cc1f371d920b0491147173b1b237f637e4f93e4cb3142ecc76e803', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '13ff6ef7c12b460d7902cc219a0c25753ad33f933f23628af672519c5be20ad1', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: '9ad42e1e0ef855fb9cc911b39526045f89781b39d18c88c8671e975a661489ae', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '1d19439f5ba0744ca3fcf2966e463dcca129379e8676d7aba2fd513a7575d287', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 85506, hash: '3dadcd058a7caca549400784b61d558a629a96201bb7c783c355fcc58085a84c', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 91509, hash: 'd695bb87e4f3c609b16708c7502c737c63fe5d631cf82fa98fe8c8a6780904a0', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 92257, hash: 'd19b4f678d9082ba17177bb97158405c5271a9532b70c3591165a15e095d2223', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 93480, hash: 'f96294ca06afa419bd89091c47cb075a0c9e7d1f243e1e3f6cdb6bfe6c3b2e11', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 100883, hash: 'ec6c727050c70f85cb7dd53f05478fd738fbe16ea7d06ed9d4f22623d1d02d73', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: 'a7307dc4ca82c8d8ff67e58c389db468889216fa57d0a6bc9c07ebabc767663c', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: 'dc130a5eea45b42bf7d76606cbee2c3d93cc09a489c8f9512c2cc9ca3f0db68d', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: '8907b0b6e4acce3088b2e61ae70ed5729fafab21ce77a56dad72fe37d37ec269', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: 'c76e83c5a0736694b16095a8ca9ca1c949578c8c081f926a949c2422563e9312', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: '1448704e7feff43cbb74851b2e28a21aa6db828cdc256101b40abc1c5d5eb11a', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '379811cf34e92dcbac875c7538d62b8385abd7285a5bd2344be8125c55c62c95', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '3408bb9d9e95460a59b856aa1549a39f33aab22a908320c27df93c6894fee81e', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '81f957008d8740ed38ed1bbf0cc64a71d897f18e7e672261e3b318c9e7531fe0', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '6fc90d235669a3a2610641f88bf9aaf5f461804af3c7bb477f703094d4906b28', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '61f3461dcc86c7c2a587104d9d6f3547898ae4f7acd05f55fb1311677fc1448f', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149531, hash: '2c913602f9b9b4122157edcc3e384618a9ad3efceedb0b7ddae268696fa082d9', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148895, hash: 'c0afea5dd5aa860e95ee1559cd5ae74085f94fc32a1a07598f0b4a38a8c15957', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144383, hash: '5302e22bf54908f246611bdbec0a374dd946b939494fc173e07ba566de6221c9', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147785, hash: 'f4bc3dd1e8641adc05c557eeb62cab386f2fab812deca359c5f17808f382e7c0', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144748, hash: '2784127db8ad61eea8b23c562b95516eb000bae5ba102bca0d4ec90dc3221f16', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '1cb3d47608fdfce5f0d865c76259a10c2f7abb60b53a66e5e8cbd0c8189510ed', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: '1ec10a826622ff07e47bde3d8ff3ad14e77a9484ebf6061046b2620e50b95338', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: '96c4465f890da2a1a893313e3a9c7caf959ec5b92e9d21ecb0435f84b2e627ad', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '815f93fe0c4344093f5d3e8dbe712d97b7d0e341f9d8e39634481b5ca3387102', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'd040b42209cafe0ddb87f14d047d2c9a3b77eeca37709f0b0d0d4b30e7413575', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '03faa237c4c998fa7ce7404d3e6bd9868aa70e7059f3eee2a94e3f63e80de9a9', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '55138b1c595a0a0e16786d7ddf78dbfea663b8b938368b8dc58f8575f743cd24', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70952, hash: '3dc6216ac773b3b04955c208cb9fb38a048e3feeb83a5422cadad3001e7fb98d', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97008, hash: 'c5f033370d4d9e19e4332d162cd0ce607f99c5e4c13182ebb7615d9374949842', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70432, hash: '326a005955c7b09cc9459c6ffbb084889dd5a0397207dabf5f76a12ab0edbc80', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140560, hash: '53c072aef1d05fd224e7ce3cf46845672c7bf308ff70bc31d65dcc7e2e47b599', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: 'f3833e1777ce32ff36efeb480c32d1294e7c80e63d66fded15b50b8f72b824db', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: 'b7abb83471eb79c6de74f56c2242dc44b37a906b9f627c2ccdffd7e4cd953e48', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: '2ac24a65c38edc790e35dd97db0d9733fd8f4de5c8e4c48bb0012e5422922b03', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: '30943829c8f4c21a7ee72057d86b5ad60223a4e9d9b3c4adf500851736cfa908', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 96860, hash: 'f45d63dd5fc5aa3cbd167314006373b6f55d52a4d38779d1feb2ec144640d9d4', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 89215, hash: 'fcd097182a0304807926f2c83af700067779f72f7344e67c102b73611e6289dd', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: 'f434ff6f8738b8737f66c3080f6e839b313cf9f6559177e2e3e0982437a6bca4', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: 'ef98828ad02eebb68d6b801b177de1e410dfe391aa5b092277600cee1a3d2cc6', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'fd793351862f2acb1c53e58dee9701f997bbc2288ecd76e7079003c81eed9720', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119626, hash: '37c5bdf48f2a0c2852db1f18cdcdbf6dc59c8804d327fd1fcacece821f377716', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104105, hash: 'e6bac9a4475aa238b89850c8bf0d79416564fba465973de9657292bab1d00090', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108115, hash: 'ad6e2bdce225b60023f9cbf52ef927416a248359e55081568fcc16f4ea99b4f0', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118873, hash: '1143bdcd36137a93cb411743509fa95432936317ea46a7050c2ffba5269b4f87', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112590, hash: 'e093417246eb6ba20cf848dbfa5ffe56b292eb35341739f05aa58d8ae92c8396', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144514, hash: '1a5c21388a8824ac34e3f9489ad49bbe6c85876e3ec9dc6f0cce322d73703a61', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143838, hash: 'df5ab7d40b26a2f6facd698d7f0fe890b0392a4b9b72fbce945332fa9ee922cc', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144127, hash: 'c39cfb8c6fdf3266e42472d9b3cac7c4c74038f2ba3798f0fb8bf2d56d6627bd', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146128, hash: 'a6ac38be7ae555aaff3c30fece90da4d87698ddb746bb30aa17d1f9b9133d8a7', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149014, hash: '14dfe6c5a8153ad547b0cf4d0b2a46d9f88ba2a4081b51849de226b40513ae18', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
