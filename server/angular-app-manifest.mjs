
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
    'destinations/index.html': {size: 82052, hash: '700e512479db22e1eb039d7498a7f4b215dd02b0d29aea613965c6aaf4f211be', text: () => import('./assets-chunks/destinations_index_html.mjs').then(m => m.default)},
    'destinations/algeria/index.html': {size: 88074, hash: '47dbb2d125e35cf23dfaab7a9a2aeea2c1915ef6227f25913141446c0febf441', text: () => import('./assets-chunks/destinations_algeria_index_html.mjs').then(m => m.default)},
    'destinations/bulgaria/index.html': {size: 88752, hash: 'df534dab40487bb9914fa45af0c9d020d2aaf43228120170976845eb1c1ea6ce', text: () => import('./assets-chunks/destinations_bulgaria_index_html.mjs').then(m => m.default)},
    'destinations/india/index.html': {size: 90039, hash: '41ac2b4097871923863f302d84c28e81f22bc2d519a13bb1e7b5e007d268911f', text: () => import('./assets-chunks/destinations_india_index_html.mjs').then(m => m.default)},
    'destinations/kyrgyzstan/index.html': {size: 97442, hash: 'd5272526a7bd7dde91d94c1a709b6aac98a4ac479ebc67fb49324780549f00c3', text: () => import('./assets-chunks/destinations_kyrgyzstan_index_html.mjs').then(m => m.default)},
    'our-story/index.html': {size: 77691, hash: 'b4220a0412d2af8e87d2b1594325c5afc4904163411421afbd0fe2c86accbfaf', text: () => import('./assets-chunks/our-story_index_html.mjs').then(m => m.default)},
    'your-dmc-partner-in-bulgaria/index.html': {size: 77114, hash: 'f6b49f4f37b190f44e806107183851069b65712cda74f1d28b6be7a3df3535fe', text: () => import('./assets-chunks/your-dmc-partner-in-bulgaria_index_html.mjs').then(m => m.default)},
    'why-book-with-us/index.html': {size: 75032, hash: '08067f77ed271267857c47706ce5d3f3bb52c964bb0403a5161e0595d09a69d4', text: () => import('./assets-chunks/why-book-with-us_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/index.html': {size: 67787, hash: 'afd8269811fd83b90e083a3d04a3d7b1fa48fbb4eaf3a144f791cecaa9feedac', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_index_html.mjs').then(m => m.default)},
    'private-tours-your-trip-your-rules/describe/index.html': {size: 80896, hash: '2d6dde628f724942e2bd7fd1ef1a8a73f38c982d7b6a921c994bfd98c68bc13f', text: () => import('./assets-chunks/private-tours-your-trip-your-rules_describe_index_html.mjs').then(m => m.default)},
    '10-unmissable-places-to-visit-on-your-bulgaria-trip/index.html': {size: 113917, hash: 'e4f5501389f2a13707a230576733d523837c4504ed680c6559fa2e43065d3dfb', text: () => import('./assets-chunks/10-unmissable-places-to-visit-on-your-bulgaria-trip_index_html.mjs').then(m => m.default)},
    'how-to-visit-song-kul-lake-in-kyrgyzstan/index.html': {size: 104659, hash: '677721c30613a3ec866adbce233b0d80da53696759c9f19db8d3f215dd04995e', text: () => import('./assets-chunks/how-to-visit-song-kul-lake-in-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'tassili-najjer-national-park-algeria-guide/index.html': {size: 107446, hash: 'ca8bda24db88392d9034ea800807af7889635f0a66516dc0ae010685b57739a0', text: () => import('./assets-chunks/tassili-najjer-national-park-algeria-guide_index_html.mjs').then(m => m.default)},
    'how-to-choose-small-group-sahara-tour-algeria/index.html': {size: 116273, hash: '43bbcaccee6c2fa5b89128ee6e7dd4a77bf41ceff5f12eaf1d4c0e2e0c4834c6', text: () => import('./assets-chunks/how-to-choose-small-group-sahara-tour-algeria_index_html.mjs').then(m => m.default)},
    'solo-group-tour-morocco/index.html': {size: 116056, hash: '5d0110f58d87019cef9a4ee8c5bdd20031de998366b036ed18c95c3eb16c4b7e', text: () => import('./assets-chunks/solo-group-tour-morocco_index_html.mjs').then(m => m.default)},
    'not-yet-but-soon/index.html': {size: 68617, hash: 'fef10ea458f5dacd73511a12fd8ecba2871a7f380cc5b7730364a4f6454c3ac4', text: () => import('./assets-chunks/not-yet-but-soon_index_html.mjs').then(m => m.default)},
    'omaya-travel-license/index.html': {size: 67887, hash: 'ba6fb94ab1a610b2352ba93e0bb3033c1716d3b50ba43cff74c3572ca6fd80f7', text: () => import('./assets-chunks/omaya-travel-license_index_html.mjs').then(m => m.default)},
    'privacy-policy/index.html': {size: 78186, hash: 'fbb24b8d6ffe6c297b97fa562ed67bbc88f5566aae37701d6c9e15ca9c9443f7', text: () => import('./assets-chunks/privacy-policy_index_html.mjs').then(m => m.default)},
    'cookie-policy/index.html': {size: 76955, hash: '760c33fb2189919700ac247a7eaecf6296bfb4d9cf3e4e934336967efb25b949', text: () => import('./assets-chunks/cookie-policy_index_html.mjs').then(m => m.default)},
    'termsconditions/index.html': {size: 83652, hash: '872c3c0e5b06d052f98443fba4e8aadd984141d0ce61a49641f7aa9b807fb1d1', text: () => import('./assets-chunks/termsconditions_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-solo-travellers-tour/index.html': {size: 149564, hash: '66c9c42faccbc65b426c09ded234c42d3e3c2fd901beae16a1371da2189eeedc', text: () => import('./assets-chunks/tour-item_tour-item-morocco-solo-travellers-tour_index_html.mjs').then(m => m.default)},
    'tour-item/tour-item-morocco-women-only-tour/index.html': {size: 148928, hash: 'ddcaf5ca96e995c51f6c677146d2cf7493ef5944ee4e1b7657c579eef1733a62', text: () => import('./assets-chunks/tour-item_tour-item-morocco-women-only-tour_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-bulgaria/index.html': {size: 144408, hash: 'aa0f60f1362ff0088f37087c18dd2a1d4237b2eea0e39ea5e7b11b4cd5bb363f', text: () => import('./assets-chunks/tour-item_women-only-tour-bulgaria_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-india/index.html': {size: 147818, hash: 'd72bdded40b1b71b80ac9d3c20616ae1e0e4ef7b56e03fbc5cd36cc31b26cc73', text: () => import('./assets-chunks/tour-item_women-only-tour-india_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-kyrgyzstan/index.html': {size: 144782, hash: 'b54e84f027dfb9bddb9b3e38e285212ae81e4c47367b7d0f539f974a37549ff7', text: () => import('./assets-chunks/tour-item_women-only-tour-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'solo-travellers-tours/index.html': {size: 88415, hash: '8c9ef0cbbb5d573067ef728c76bb1b5285268cfe6fc859ef2ac67673f2e21714', text: () => import('./assets-chunks/solo-travellers-tours_index_html.mjs').then(m => m.default)},
    'all-ages-tours/index.html': {size: 88192, hash: '81905d5b20559084791813a423a4cac1c212fcdcfa577220f42ea57986ee3a73', text: () => import('./assets-chunks/all-ages-tours_index_html.mjs').then(m => m.default)},
    'calendar-2027/index.html': {size: 70948, hash: '293fd0b123e0c74ee6aeddf669e4e22b723fd5befb0cfb048be1b618a6711f75', text: () => import('./assets-chunks/calendar-2027_index_html.mjs').then(m => m.default)},
    'calendar-2027/september/index.html': {size: 97003, hash: '3968800bb368046e63902b888930f6f3040846507761709f13a38639801e0bf7', text: () => import('./assets-chunks/calendar-2027_september_index_html.mjs').then(m => m.default)},
    'calendar/index.html': {size: 70431, hash: '685db6ed8547109a31640433e0dc765ab8ab6737edbea103d2c29e4f0590a203', text: () => import('./assets-chunks/calendar_index_html.mjs').then(m => m.default)},
    'destinations/morocco/index.html': {size: 93452, hash: 'ca46881b1e557e5821682f3ceb0e1411a8e36b897743609cdf32a2039b890860', text: () => import('./assets-chunks/destinations_morocco_index_html.mjs').then(m => m.default)},
    'destinations/namibia/index.html': {size: 85727, hash: '8a53f9c4bc31fd37f927d406144f4ab25dc5cb43eb3fc224947d9f0b987323d8', text: () => import('./assets-chunks/destinations_namibia_index_html.mjs').then(m => m.default)},
    'tours-list/index.html': {size: 105004, hash: 'bb0ec1e7b394e0b44c71d3087506c5e0d6f3d884868f7823c8c29feb1c36442f', text: () => import('./assets-chunks/tours-list_index_html.mjs').then(m => m.default)},
    'classic-tours/index.html': {size: 94993, hash: 'ef53c84c6f90898141c555facb6e2cb5fda275e12fe057a1870d8cc0b97831fb', text: () => import('./assets-chunks/classic-tours_index_html.mjs').then(m => m.default)},
    'women-only-tours/index.html': {size: 94914, hash: 'bdba57568d5a8172a73a02440e0e39fcc693619d25158b9c4bc1c65be685f2e8', text: () => import('./assets-chunks/women-only-tours_index_html.mjs').then(m => m.default)},
    'tour-item/women-only-tour-namibia/index.html': {size: 140572, hash: 'f6e81eed16f88b6850313dd8913820b5d22ec1eefee476689179b930d056caa4', text: () => import('./assets-chunks/tour-item_women-only-tour-namibia_index_html.mjs').then(m => m.default)},
    'morocco-casablanca-marrakech-route-guide/index.html': {size: 95514, hash: '492670ed1018254bcb28175d0fa43b297fb72cd4ed798861823b52fade713c4c', text: () => import('./assets-chunks/morocco-casablanca-marrakech-route-guide_index_html.mjs').then(m => m.default)},
    'women-only-kyrgyzstan-what-to-expect/index.html': {size: 108344, hash: '00754110fb8a3f09bcfc98a5b26193e4e6606637d1c73f933c8024786939c59e', text: () => import('./assets-chunks/women-only-kyrgyzstan-what-to-expect_index_html.mjs').then(m => m.default)},
    'song-kul-yurt-stay-packing-guide/index.html': {size: 95746, hash: '59e3e16e28a970dc38e5bfc10d13ee4eb77af8c9ddaabc6e19d408e3272d854b', text: () => import('./assets-chunks/song-kul-yurt-stay-packing-guide_index_html.mjs').then(m => m.default)},
    'bulgaria-classic-women-only-tour-comparison/index.html': {size: 94901, hash: 'eefd10ef3af8fda564ea83e5504643dbe0e1bf96536c3156edbfa3bfb16cf835', text: () => import('./assets-chunks/bulgaria-classic-women-only-tour-comparison_index_html.mjs').then(m => m.default)},
    'best-time-to-visit-kyrgyzstan/index.html': {size: 119626, hash: '2153c5f68649a85c9377835720c3409e8c9fa34cbffe041d38c530b4f82f945e', text: () => import('./assets-chunks/best-time-to-visit-kyrgyzstan_index_html.mjs').then(m => m.default)},
    'dharavi-mumbai-guide/index.html': {size: 104103, hash: 'ccf2266d4b967b9e77e7815129aaab923d7801c0a5c94d9623a704581e97c383', text: () => import('./assets-chunks/dharavi-mumbai-guide_index_html.mjs').then(m => m.default)},
    'cape-town-to-windhoek-namibia-guide/index.html': {size: 108113, hash: '241390691f22bc9fd7508e2e023083b917ab0ee6b8cb47d8e2e541be908621d3', text: () => import('./assets-chunks/cape-town-to-windhoek-namibia-guide_index_html.mjs').then(m => m.default)},
    'women-only-tour-namibia-what-to-expect/index.html': {size: 118873, hash: 'a18be1eb0fc4207b32d26a104884da7a4951a7bf85f61798874693f36ec08afc', text: () => import('./assets-chunks/women-only-tour-namibia-what-to-expect_index_html.mjs').then(m => m.default)},
    'the-complete-visitor-guide-to-rila-monastery/index.html': {size: 112588, hash: '5e79c63d1b5f8169dc4707b54000216d09606799322d7d46f942518c8340d98d', text: () => import('./assets-chunks/the-complete-visitor-guide-to-rila-monastery_index_html.mjs').then(m => m.default)},
    'tour-item/algeria-desert-expedition-tadrart-rouge/index.html': {size: 144551, hash: '828628fe8d24a0bb353c4089266eb47f9c3c58ebb1c7f184a9208d3d703947a5', text: () => import('./assets-chunks/tour-item_algeria-desert-expedition-tadrart-rouge_index_html.mjs').then(m => m.default)},
    'tour-item/bulgaria-beyond-the-ordinary/index.html': {size: 143863, hash: 'a43fdd64cdf73c05dea96376d57ea9f7193be039cdc61920481c15209f34f42d', text: () => import('./assets-chunks/tour-item_bulgaria-beyond-the-ordinary_index_html.mjs').then(m => m.default)},
    'tour-item/india-mumbai-ajanta-ellora-kanha-tour/index.html': {size: 144159, hash: '0593d0c0c236069f046f530aa2307f73fd85576338117ed7123454faf3e810ff', text: () => import('./assets-chunks/tour-item_india-mumbai-ajanta-ellora-kanha-tour_index_html.mjs').then(m => m.default)},
    'tour-item/kyrgyzstan-tour/index.html': {size: 146162, hash: 'd3e5edc346eb2f694265436dd966e359c130a913547692f8a9d97bb41f0ad5d3', text: () => import('./assets-chunks/tour-item_kyrgyzstan-tour_index_html.mjs').then(m => m.default)},
    'tour-item/morocco-tour/index.html': {size: 149047, hash: 'fd90a0c5ff493f9e4bdc291cd5ae1b64a1872249c48a93999fbd5f4308e342d3', text: () => import('./assets-chunks/tour-item_morocco-tour_index_html.mjs').then(m => m.default)},
    'styles-AULNDKZ4.css': {size: 14549, hash: 'pYHC3y3llgI', text: () => import('./assets-chunks/styles-AULNDKZ4_css.mjs').then(m => m.default)},
    'maplibre.css': {size: 69325, hash: 'UU8TY17XM04', text: () => import('./assets-chunks/maplibre_css.mjs').then(m => m.default)}
  },
};
