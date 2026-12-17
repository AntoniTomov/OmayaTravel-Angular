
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
      "chunk-D5xXrjw6.js"
    ],
    "route": "/search"
  },
  {
    "renderMode": 0,
    "status": 404,
    "preload": [
      "chunk-C715U4CY.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/**"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C715U4CY.js",
      "chunk-DW2LmWkC.js"
    ],
    "route": "/enquire-now"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BEbBSXL5.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/blog-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CE5oweib.js"
    ],
    "route": "/contact"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-8a1jiQxN.js"
    ],
    "route": "/faq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BG9pGofI.js"
    ],
    "route": "/our-story"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-C5Xd5ztV.js"
    ],
    "route": "/your-dmc-partner-in-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BHS9IYxL.js"
    ],
    "route": "/why-book-with-us"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-B8UV_ioJ.js"
    ],
    "route": "/private-tours-your-trip-your-rules"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-kovh9iZ3.js",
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
      "chunk-wjCNR2Cx.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/destinations"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-wjCNR2Cx.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/destinations/algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-wjCNR2Cx.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/destinations/bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-wjCNR2Cx.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/destinations/india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-wjCNR2Cx.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/destinations/kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-wjCNR2Cx.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/destinations/morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-wjCNR2Cx.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/destinations/namibia"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CsPoSwmG.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js"
    ],
    "route": "/tours-list"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CsPoSwmG.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js"
    ],
    "route": "/classic-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CsPoSwmG.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js"
    ],
    "route": "/women-only-tours"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-CsPoSwmG.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js"
    ],
    "route": "/short-trips"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CsPoSwmG.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js"
    ],
    "route": "/solo-travellers-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CsPoSwmG.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js"
    ],
    "route": "/all-ages-tours"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3rQhzEqx.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js"
    ],
    "route": "/calendar-2027"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-CsPoSwmG.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js"
    ],
    "route": "/calendar-2027/september"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-3rQhzEqx.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js"
    ],
    "route": "/calendar"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/algeria-desert-expedition-tadrart-rouge"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/bulgaria-beyond-the-ordinary"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/india-mumbai-ajanta-ellora-kanha-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/kyrgyzstan-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/morocco-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/tour-item-morocco-solo-travellers-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/tour-item-morocco-women-only-tour"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/women-only-tour-bulgaria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/women-only-tour-india"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/women-only-tour-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/women-only-tour-namibia"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-DbM_bl_Y.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-mBbV1Z-e.js",
      "chunk-BjcXLHW_.js"
    ],
    "route": "/tour-item/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/morocco-casablanca-marrakech-route-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/women-only-kyrgyzstan-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/song-kul-yurt-stay-packing-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/bulgaria-classic-women-only-tour-comparison"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/10-unmissable-places-to-visit-on-your-bulgaria-trip"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/maroko-za-zheni-pateshestvenichki"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/ezeroto-song-kul-kirgistan"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/india-otblizo"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/sauditska-arabiya-za-zheni"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/turoperator-indiya-kak-da-izberesh"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/patuvane-do-namibiya"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/armeniya-kratko-patuvane"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/how-to-visit-song-kul-lake-in-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/tassili-najjer-national-park-algeria-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/how-to-choose-small-group-sahara-tour-algeria"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/solo-group-tour-morocco"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/best-time-to-visit-kyrgyzstan"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/dharavi-mumbai-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/cape-town-to-windhoek-namibia-guide"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
    ],
    "route": "/women-only-tour-namibia-what-to-expect"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-F1J6L9Tt.js",
      "chunk-PgG3idnk.js",
      "chunk-BvoxXeAb.js",
      "chunk-BjcXLHW_.js",
      "chunk-bLX_8zqY.js"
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
    'index.csr.html': {size: 16302, hash: 'a9012d0e1f7da112fc312523dca33168b623cf6302bff43c2c7b1649516aa173', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 15210, hash: '284b1b8dd66bb6f0acb89233607ce4767b32d89fd46849860be662d02e7854f5', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 111986, hash: '6bd5090a163ccd4c952dc26bc8cf77a5514ca35f4605c0230467d379f42ad83f', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'enquire-now/index.html': {size: 80534, hash: 'f029359160c8b623555d20e2e78c2123d84ccde948095d44282bb3eb80f1d699', text: () => import('./assets-chunks/enquire-now_index_html.mjs').then(m => m.default)},
    'blog-list/index.html': {size: 99973, hash: 'f3f4afe27746102f28fd89a67104d3ce05d09aa314a02bd27d05c723f45416e3', text: () => import('./assets-chunks/blog-list_index_html.mjs').then(m => m.default)},
    'contact/index.html': {size: 67817, hash: 'f0307c45ecf8f9c7d9c41127b8d53f458aceeb8a99f2d7d15c6cbe11c7159c13', text: () => import('./assets-chunks/contact_index_html.mjs').then(m => m.default)},
    'faq/index.html': {size: 83843, hash: 'd3068c12ad5864e0be662db25d625b4d5b584f3523ffe871ef3969cd1c36b342', text: () => import('./assets-chunks/faq_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'b4220a0412d2af8e87d2b1594325c5afc4904163411421afbd0fe2c86accbfaf', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: 'f6b49f4f37b190f44e806107183851069b65712cda74f1d28b6be7a3df3535fe', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '08067f77ed271267857c47706ce5d3f3bb52c964bb0403a5161e0595d09a69d4', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: 'afd8269811fd83b90e083a3d04a3d7b1fa48fbb4eaf3a144f791cecaa9feedac', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '2d6dde628f724942e2bd7fd1ef1a8a73f38c982d7b6a921c994bfd98c68bc13f', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    'destinations/index.html': {size: 82052, hash: '700e512479db22e1eb039d7498a7f4b215dd02b0d29aea613965c6aaf4f211be', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 88074, hash: '47dbb2d125e35cf23dfaab7a9a2aeea2c1915ef6227f25913141446c0febf441', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 88752, hash: 'df534dab40487bb9914fa45af0c9d020d2aaf43228120170976845eb1c1ea6ce', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 90039, hash: '41ac2b4097871923863f302d84c28e81f22bc2d519a13bb1e7b5e007d268911f', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 97442, hash: 'd5272526a7bd7dde91d94c1a709b6aac98a4ac479ebc67fb49324780549f00c3', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: '0e298d22e496fd1a7a9cd85e86f10d1e745bf9a5556000b8340f0aaab961f037', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: 'db8d29b27c708f26d5ffd426ecdd015c3d58d9192d8720425e917dde9a70f6e4', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: 'e5789be62973be485631a16fac421dde3ea12b77f5b86c09b1a0e0cab09c1e55', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '8928d3aec8bf5b2423c17008fc952da2f4b950e8c0123d5872039265b84347ac', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: 'e23f77a2547f2ea3b3d980c0b84eb3f84e055a2f063d1f427e2a3080825bf922', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149564, hash: '66c9c42faccbc65b426c09ded234c42d3e3c2fd901beae16a1371da2189eeedc', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148928, hash: 'ddcaf5ca96e995c51f6c677146d2cf7493ef5944ee4e1b7657c579eef1733a62', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144408, hash: 'aa0f60f1362ff0088f37087c18dd2a1d4237b2eea0e39ea5e7b11b4cd5bb363f', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147818, hash: 'd72bdded40b1b71b80ac9d3c20616ae1e0e4ef7b56e03fbc5cd36cc31b26cc73', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144782, hash: 'b54e84f027dfb9bddb9b3e38e285212ae81e4c47367b7d0f539f974a37549ff7', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: '79773d6fe71207e9ce165d18f76089e66d60e999a93f260178ad3901751d977c', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '8212bd0c6e21283db28c4ee40db0f67a0d8a58e375ff54d0b7e54d11a236796e', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: '9eef5b5fa18e4e4a0e0d7012cd3140588d843b9d698b6d4d78e849a7173443c7', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: 'f7e9fc8bf83eddf03cf02087930187570b9cdfa1af8983eec59ddd6009ddcd5a', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '5c7acb89fbc8bad18d1579ca2d576bc72b3a223612ff9697ccfe03b563695d2a', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140586, hash: '28e4a49c895788d8198a59d6a035285c1229c84d68cd317dc03ca2314115e65d', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '7bee3564214ed495672f763c47aa6169887dc92f0c9dcaa300f266dd8cac0f2d', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: 'dbf9f32672297851db277c22010b97e66d1e10217254b56bbfd8def3ac7e0092', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: '2c429fab702ffa5c5459ecd2af7b7b2e7866c83aa56bdef3f14594e0b3ac9181', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: 'fe044e13a64caa4f7df20d0f64800b30b5499e983c40a181829b375e0ed9540b', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: 'fd5465688d30389b4670962695bd6d5e625e1e9fa069baa8474b1538d17813cd', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '3ea0339f88c4f3859c3e68ed15c3719d5d2e5fff5183de09ee847b881c501529', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: '8d3f117ab660cc4bcf7ad66ca0d000f2f83bd6e53f90d1229426522c7d54d1d6', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '19922121924a654d2ef0bde181b66237d5e77902a8df6cda0ecadb026b6f5d02', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '3b9b0fc616dc8966fd30f6c4d3aec2ae4240e8c533c836e3f87eb5f0f70e8489', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 93434, hash: '8529022c322dbd933f8afded15c69ab97ff5aa5fffaf381cd48893e656f2dfda', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 85716, hash: 'b0da05ff1e77d7eca90d69f26a70c61a2a866a7aca55202a1360661831603408', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: '6b7f17d54ce18bf1400f1fbaea895d71063ef6dc1be44e09633f3836200e17e3', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: '6730b315940a876d02bdb0a5a8084e922b17ca9152890acc1f8e6172851e6d93', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: '74216a448ce38d2dbbcb46c0b1f62d36037818a180b444bd518ede333b86f425', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119928, hash: 'a6c0e1012ed58502fcc0508e0f56cf89ff39b3ed070c101dfe4def33386f5430', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104263, hash: 'd018310daf04cd4d8f4a065d3beba3288a781c5293a7fb2ce5b69659bacc22ba', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108325, hash: '9494e6ea54a09455cb710311f95b03f1419dc1ca8e6335ac31115d8591d9c1c4', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 119159, hash: '0deccc4267629e38440ee82f65ffe6dc97a1b7e4f29b242681c732abdff83a96', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112787, hash: '7d267207f07a880694bac3504781c4372890ec2a7a9ae673d255c77b176a03d8', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144547, hash: '7040e6107d8ff657b8923d8a26a04a61a0a1f5cee240603891ff5d8c97946db8', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143876, hash: '740bcd65ae6d552019b7cf8dabdf7db343ae1f536ba6614b1a9e286f0f60e965', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144155, hash: 'c472ba30d92c11bc7942a4303caaac07f4ed6c1481da5cd89297d1014bb3f337', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146161, hash: '2f2bc43625bea750bb0e2489705f37b48b5c6305ef0f1683b0d0baff63ddb54b', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149047, hash: '30317d62c539157b683bd48694ef9baa6bee2d84a137837c9ce22c7a03ca22a7', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
