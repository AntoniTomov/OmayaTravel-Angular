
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
      "chunk-DlOqn_2y.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-CePtUVw4.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CePtUVw4.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CTZjYSD3.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BCVYer4Z.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BqBYT2cZ.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DEPMAalF.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-9NSNZkiR.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DPQCewE3.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-D0FmFwct.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DBvBfFM6.js",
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
      "chunk-COs7Fm5G.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-COs7Fm5G.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-COs7Fm5G.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-COs7Fm5G.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-COs7Fm5G.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-COs7Fm5G.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-COs7Fm5G.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B5ToThLX.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B5ToThLX.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B5ToThLX.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-B5ToThLX.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B5ToThLX.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B5ToThLX.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cixkhnq_.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B5ToThLX.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-Cixkhnq_.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-BGAS9BGZ.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-BAHcbRU_.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DA_rCfTy.js",
      "chunk-D2SMKddm.js",
      "chunk-BDQxDya_.js",
      "chunk-DeLxhlo6.js",
      "chunk-Bw4D18Nc.js"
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
    'index.csr.html': {size: 16302, hash: '05307ebcd7f390d22b1533076ff6e532043dfec83235f122bf3290f0ba005379', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '1f4e71c56656eb2ff43ef83117633c987fdddb81074233026e43b67b8829d0b2', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 89177, hash: '0b6c71901c6cfd1237031453bb209042092ccee188530e397945615dde1a40c3', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 95266, hash: '5f9818ebd670f123665be19bca65268414e89ea12122c4bbf07cc44f3d7c2daf', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 96028, hash: 'f62c0cbb3a6297ddd35074ee7ec81d49048f52814c19f843a8582f1ea47f2194', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 97251, hash: 'f2493cfab7a76535ab55fa8afe38f941cf655919b40d5e680ee6031a31203986', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 104726, hash: 'd3e75871ca98a8dfa0dd9d8f6eb4c2d02282147c562f222d03e5098bdfdf0b25', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 81362, hash: '2b687f5d721be992286b8d02c93e65e8f5dcd12d9a8b5f6e2a5125d1a5b2cff6', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 80785, hash: 'aa9f19c71314e6070df3d6cac4881169b4b2a11660b87c00d66a87fda9c5d19e', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 78703, hash: '675ee33cf3a5a9165a1cfd77044c62da734a7c7b206ac0f606c9f66da7d4bdf6', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 71458, hash: '39cf3fea01dda4034c047ee349866b1e1415521b567bd3f9c2badb6df2eb20df', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 84567, hash: '793aa19e26c1eb8a1fd9f49c9f8fe5f024b0f9e20bd3da38df33343ab4104986', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'index.html': {size: 115738, hash: 'f3683a00c5e122f2a0e4be8f332c276f6ccad10ad605c02a9c42c119d7794ad9', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 84205, hash: '0b61f115630cdea6ecb3d4d343720a8eec3e65e53d10983fca9b90c8cfa747c2', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 103644, hash: '41b54b510e2088a5e9cb3c17a882d7d81df7133572b631842ce8a678b33d1e17', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 71488, hash: '5977fd00316569f23c6d1ccab797d09afc26d04a16dddcd3d94ef3390a8849b4', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 87514, hash: 'f52809b0a82d9ed727c891858f368e6d82d79b610b0fd8ab4fb38065b4332222', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 72288, hash: '0b868169fae1d29b4adfe1ef4e2a136785f6d90f67b6a1a9e85d4f1fbb2aecca', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 71558, hash: '9df14edd4466562a6afa714f7d5982986f3ae9f82867f13dbd1028a30afb36d8', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 81857, hash: '59072df76f48268c4c079908c8f41de9da477ec554d1a7acc0f559cd44d124ac', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 80626, hash: 'e95b999fe9ce61f8462d5cd4b48fef6b7ff9ae0cc9404a3a25e099601d2f6197', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 87323, hash: '7495bea526e392ab16fa07be7e89fea5bf91f47e68cf5467e785b80b1b92a997', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 153500, hash: '5d79b3a73628dfeb10001a6437c2541ca1fb430c136031fc7e3c0d4e566684a5', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 152864, hash: 'bf32395d4d4752c402e0aea0d7b67239e8db697d87b2b6bde52450295630ecdc', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 148352, hash: 'e751ba591e94dc45439222f3553833289f9bc9afe9fa68e531f4ecfa40f10e37', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 151754, hash: '3a73cef6303a89953f94b97d905921dc19b4a4ddcf85a3026f69a4660218b55c', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 148717, hash: '18b7d10b5afad6595d2be33330c21db9c04b12af4fd0201ed57996f278bfeff9', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 117588, hash: 'e98a13a337115770bef9dbbfacf7da7428d2886fe8c5a599d918d6164c85fb3d', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 108330, hash: '40b063fcb5a1148e0cf189385e9cbaffd554ebb5a776c5755aeac85ec32b0dd7', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 111117, hash: 'dba6d5fb2cae93525a7710353541fe445c7d2e6875e7cb701a2c2e45fcab29c9', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 119944, hash: '81b49d7e7170640b8c006d6d09662177c526bc5dd35ecba030c15d587cfb6449', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 119727, hash: '911d947027d1156624777a225e14e073fc4e5607abe62434f510f537cd7ffe99', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 92086, hash: '0bd52648034756567560190cac65d5579d490af54f444c98fbb717f23426683a', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 91863, hash: 'd2222c1eaa725edb378eec6e5e13baf9e237b762b64eeb7453bf4b4e305e956b', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 74619, hash: '3596cb7f385747148714a5feff588ebe963fde055cbaa9865a7165ea35a0d806', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 100674, hash: '2bb11f5ba5e35637cf0a1f7aef4afa51c9b8bd43c20aa4157895943b97ca345b', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 74102, hash: '9dbd22448af95d2687855f733e17ee89da50d058d4467a6436d5a21048476c76', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 144529, hash: '005be88a5e64a2af4cf54eb0e71561d1a1fb70d54d756263b9c19afa941ad956', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 99185, hash: '59dedf3a3845483a79469eed00fc13a90e39532b924aed90ddd38c0620b1a0c4', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 112015, hash: '7bfb3f6481ce1c069893cbb8280a873a73d09fafeb6d1547291855717db4181f', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 99417, hash: 'e26e7c93b990b2eadee590a48b9c38e731f25225b088c6108f14f707ad63ca35', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 98572, hash: '4bc9fad062f7d837ec4e491108959fd995bd49e5f9f23022b650f0b36d167bc5', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 100661, hash: '57a9367d3fbfcfae9cb83b88e176cd48d022670fc2d6fabeee848e319c9b75ab', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 92981, hash: 'e1a278e214864f0b423f0fe02f5e19af190e4b7acc6ed4cc09ad30b81e63ae79', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 108675, hash: 'a582b404670fcd419421e2a92aadc58927e0c4ca99022620eaf9a48ff7af38d2', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 98664, hash: 'd88b12cb34b06fa250634b90493462146ecab2e676c1500c5b4cdbe97053dcc2', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 98585, hash: '886ced40667eea57c645d1151f927784e3cc1b0c6acfc5d50b81462854f3f25a', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 123595, hash: 'b8a03222f9d30f495dc13606a195119e5e221f17d42295ca53206e4e4b931c86', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 107930, hash: '2b8694d4c7b4f4b0cfc4c9855174622ee750ea00837a555b849d84a81bf449c2', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 111992, hash: '22ce541c080aeaea9d760f1cf5b8a539711563097df094cd6a2dfc30cd8d8a13', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 122826, hash: '44aa6b2ea2a81006eb5b018c357291db949fe50c0d2ed85f5479abf6103996cc', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 116454, hash: 'a9ece5ba0d037989ca36017fb0daa19b1136dd5f28e40f8a374f1f893a63c58a', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 148173, hash: 'd9a3356a826f0441673cf8fa22aa019a77f7ceeefef789d46cab44ff90c34452', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 147807, hash: '74b5abf1891de9d382d4bf8f32cf8c5a65cc8f0fe5e24926e226555b7ae102ea', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 148096, hash: '63dfa53d634d6f06fc6b552a6a4d92193d054653d6ad31621a6984c75d97fffa', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 150097, hash: 'f4946a2e560625096d814bafb1eeaf81d1bea696623ed8e9f46a860010f1403b', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 152983, hash: 'd8b1ffe76adab9ab84fa98efc23d9ae9b97a777b8c6ac47b6d843dbd81ac91b8', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
